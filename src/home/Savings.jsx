import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PLANS } from '../data/plans';
import { Arrow, Reveal, SectionHead, SmartLink } from '../ui/primitives';

const MIN = 10;
const MAX = 10000;
const PRESETS = [500, 1000, 2500, 5000, 10000];
const fmt = (n) => Math.round(n).toLocaleString('en-US');

/* Steps of 1 below 100, 10 from 100 and 50 from 1,000 */
const snap = (s) => {
  const step = s >= 1000 ? 50 : s >= 100 ? 10 : 1;
  return Math.max(MIN, Math.min(MAX, Math.round(s / step) * step));
};
const posToShips = (p) => snap(Math.exp(Math.log(MIN) + (p / 1000) * (Math.log(MAX) - Math.log(MIN))));
const shipsToPos = (s) => Math.round(((Math.log(s) - Math.log(MIN)) / (Math.log(MAX) - Math.log(MIN))) * 1000);

export function BillingSwitch({ yearly, onChange, labels, dark = false }) {
  return (
    <div className={`relative flex p-1 rounded-xl ${dark ? 'bg-white/[.08]' : 'bg-line-soft'}`} dir='ltr'>
      <span
        aria-hidden='true'
        className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-[9px] bg-white transition-transform duration-[450ms] ease-[cubic-bezier(.34,1.3,.64,1)] ${dark ? '' : 'shadow-[0_2px_6px_rgba(15,23,42,.08)]'}`}
        style={{ transform: yearly ? 'translateX(100%)' : 'translateX(0)' }}
      />
      {[false, true].map((isYearly) => {
        const on = yearly === isYearly;
        return (
          <button
            key={String(isYearly)}
            type='button'
            aria-pressed={on}
            onClick={() => onChange(isYearly)}
            className={`relative z-[1] w-[104px] h-9 text-[14px] font-bold cursor-pointer transition-colors duration-300 flex items-center justify-center gap-1.5 ${
              on ? 'text-ink' : dark ? 'text-mist' : 'text-mute'
            }`}
          >
            {isYearly ? labels.yearly : labels.monthly}
            {isYearly && (
              <span className='text-[10.5px] font-extrabold text-ok bg-ok-soft px-[5px] py-px rounded-full'>{labels.discount}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

const Savings = () => {
  const { t } = useTranslation('home');
  const names = t('savings.plans', { returnObjects: true });
  const [ships, setShips] = useState(1000);
  const [typed, setTyped] = useState(null);
  const [yearly, setYearly] = useState(false);

  const totals = PLANS.map((p) => (yearly ? p.yearly : p.monthly) + ships * p.perShipment);
  const best = totals.indexOf(Math.min(...totals));
  const maxT = Math.max(...totals);
  const save = Math.max(0, totals[0] - totals[best]);
  const pos = shipsToPos(ships) / 10;
  const bestName = names[best]?.name;

  const sub =
    best === 0
      ? t('savings.saveSubBasic', { plan: bestName })
      : save > 0
        ? t('savings.saveSub', { m: fmt(save), b: names[0]?.name })
        : t('savings.saveSubZero');

  const commitTyped = () => {
    if (typed !== null) {
      const n = parseInt(typed.replace(/\D/g, ''), 10);
      if (n) setShips(Math.max(MIN, Math.min(MAX, n)));
    }
    setTyped(null);
  };

  return (
    <section id='savings' className='relative px-5 py-[clamp(64px,9vw,130px)] bg-ink text-white overflow-hidden'>
      <div
        aria-hidden='true'
        className='absolute inset-0 pointer-events-none bg-[radial-gradient(rgba(125,211,252,.09)_1.5px,transparent_1.7px)] bg-[length:30px_30px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000,transparent_80%)]'
      />
      <div
        aria-hidden='true'
        className='absolute left-1/2 top-[-30%] w-[90%] h-[90%] -translate-x-1/2 pointer-events-none bg-[radial-gradient(closest-side,rgba(14,165,233,.42),rgba(14,165,233,0))]'
      />

      <div className='relative max-w-[1240px] mx-auto flex flex-col gap-[clamp(32px,4vw,48px)]'>
        <SectionHead light eyebrow={t('savings.eyebrow')} title={t('savings.title')} text={t('savings.text')} />

        <Reveal className='rv grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-5 items-stretch' style={{ '--rv-y': '40px', '--rv-d': '.1s' }}>
          {/* Calculator */}
          <div className='flex flex-col gap-[22px] p-[clamp(22px,3vw,32px)] rounded-[28px] bg-white/[.05] border border-white/[.12]'>
            <div className='flex items-center justify-between gap-3 flex-wrap'>
              <span className='text-[15px] font-bold text-mist'>{t('savings.perMonth')}</span>
              <BillingSwitch
                dark
                yearly={yearly}
                onChange={setYearly}
                labels={{ monthly: t('savings.monthly'), yearly: t('savings.yearly'), discount: t('savings.discount') }}
              />
            </div>

            <div className='flex items-baseline gap-3 flex-wrap'>
              <input
                type='text'
                inputMode='numeric'
                dir='ltr'
                aria-label={t('savings.perMonth')}
                value={typed ?? fmt(ships)}
                onFocus={(e) => e.target.select()}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, '').slice(0, 5);
                  setTyped(digits ? fmt(+digits) : '');
                  const n = +digits;
                  if (n >= MIN && n <= MAX) setShips(n);
                }}
                onBlur={commitTyped}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') e.currentTarget.blur();
                }}
                style={{ width: `${(typed ?? fmt(ships)).length + 0.6}ch` }}
                className='min-w-[2ch] bg-transparent border-0 border-b-2 border-dashed border-brand-300/35 rounded-none p-0 m-0 text-[clamp(56px,7vw,88px)] font-extrabold leading-none tracking-[-.04em] tabular-nums text-white outline-none focus:border-brand-300'
              />
              <span className='text-[16px] font-semibold text-mist'>{t('savings.unit')}</span>
            </div>

            <div dir='ltr' className='flex flex-col gap-3'>
              <div className='relative h-11 flex items-center'>
                <div className='absolute inset-x-0 h-2 rounded bg-white/[.12] overflow-hidden'>
                  <div className='h-full rounded bg-gradient-to-r from-brand-500 to-brand-300' style={{ width: `${pos}%` }} />
                </div>
                <input
                  type='range'
                  min='0'
                  max='1000'
                  step='1'
                  value={Math.round(pos * 10)}
                  aria-label={t('savings.perMonth')}
                  onChange={(e) => setShips(posToShips(+e.target.value))}
                  className='range-ghost relative w-full h-11 m-0 opacity-0 cursor-pointer'
                />
                <span
                  aria-hidden='true'
                  className='absolute top-1/2 w-7 h-7 -mt-3.5 -ml-3.5 rounded-full bg-white shadow-[0_0_0_6px_rgba(125,211,252,.25),0_6px_16px_rgba(0,0,0,.3)] pointer-events-none'
                  style={{ left: `${pos}%` }}
                />
              </div>
              <div className='flex justify-between font-mono text-[12px] text-mute'>
                <span>10</span>
                <span>100</span>
                <span>1,000</span>
                <span>10,000</span>
              </div>
            </div>

            <div className='flex flex-wrap gap-2'>
              {PRESETS.map((p) => {
                const on = p === ships;
                return (
                  <button
                    key={p}
                    type='button'
                    onClick={() => setShips(p)}
                    className={`h-10 px-3.5 rounded-full border font-mono text-[13px] font-bold cursor-pointer transition-[background-color,color,border-color] duration-[250ms] ${
                      on ? 'border-white bg-white text-ink' : 'border-white/20 bg-transparent text-brand-100 hover:border-white/40'
                    }`}
                  >
                    {fmt(p)}
                  </button>
                );
              })}
            </div>

            <div className='mt-auto flex flex-col gap-1.5 p-5 rounded-[20px] bg-gradient-to-br from-brand-600 to-brand-400 shadow-[0_20px_44px_rgba(2,132,199,.35)]'>
              <span className='text-[14px] font-bold text-brand-50'>{t('savings.switchTo', { plan: bestName })}</span>
              <span className='flex items-baseline gap-2 flex-wrap'>
                <span dir='ltr' className='text-[clamp(36px,4vw,48px)] font-extrabold tracking-[-.03em] tabular-nums'>
                  {fmt(save * 12)}
                </span>
                <span className='text-[15px] font-bold text-brand-50'>{t('savings.perYear')}</span>
              </span>
              <span className='text-[13.5px] text-brand-50'>{sub}</span>
            </div>
          </div>

          {/* Plans */}
          <div className='flex flex-col gap-3'>
            {PLANS.map((plan, i) => {
              const isBest = i === best;
              const fee = yearly ? plan.yearly : plan.monthly;
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col gap-3 px-5 py-[18px] rounded-[22px] border transition-[background-color,border-color,box-shadow,scale] duration-[400ms,400ms,400ms,500ms] ease-spring ${
                    isBest
                      ? 'bg-white border-white shadow-[0_24px_60px_rgba(14,165,233,.4)] scale-[1.015]'
                      : 'bg-white/[.05] border-white/[.12]'
                  }`}
                >
                  <div className='flex items-center justify-between gap-2.5 flex-wrap'>
                    <span className='flex items-center gap-2.5'>
                      <span className={`text-[18px] font-extrabold ${isBest ? 'text-ink' : 'text-white'}`}>{names[i]?.name}</span>
                      {isBest && (
                        <span className='px-2.5 py-1 rounded-full bg-brand-600 text-white text-[12px] font-extrabold'>{t('savings.best')}</span>
                      )}
                    </span>
                    <span dir='ltr' className={`text-[24px] font-extrabold tabular-nums whitespace-nowrap ${isBest ? 'text-ink' : 'text-white'}`}>
                      {fmt(totals[i])}
                      <span className={`ms-1 text-[12px] font-semibold ${isBest ? 'text-body' : 'text-mist'}`}>{t('savings.sarMo')}</span>
                    </span>
                  </div>
                  <div dir='ltr' className={`h-2.5 rounded-[5px] overflow-hidden ${isBest ? 'bg-line-soft' : 'bg-white/10'}`}>
                    <div
                      className={`h-full rounded-[5px] transition-[width] duration-[600ms] ease-expo ${isBest ? 'bg-gradient-to-r from-brand-600 to-brand-400' : 'bg-brand-300/50'}`}
                      style={{ width: `${(totals[i] / maxT) * 100}%` }}
                    />
                  </div>
                  <div className={`flex flex-wrap gap-x-4 gap-y-1.5 text-[13.5px] ${isBest ? 'text-body' : 'text-mist'}`}>
                    <span>
                      {t('savings.subscription')}{' '}
                      <b dir='ltr' className={`font-mono ${isBest ? 'text-ink' : 'text-white'}`}>
                        {fee ? `${fmt(fee)} SAR` : t('savings.free')}
                      </b>
                    </span>
                    <span>
                      {t('savings.pickups')} <b className={isBest ? 'text-ink' : 'text-white'}>{names[i]?.pickups}</b>
                    </span>
                  </div>
                </div>
              );
            })}
            <div className='flex items-center gap-3 flex-wrap mt-1.5'>
              <SmartLink
                to='/create-account'
                className='inline-flex items-center gap-2 h-[50px] px-[22px] rounded-[13px] bg-white text-brand-600 text-[15px] font-extrabold whitespace-nowrap hover:text-brand-700'
              >
                {t('savings.cta', { plan: bestName })}
                <Arrow />
              </SmartLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Savings;
