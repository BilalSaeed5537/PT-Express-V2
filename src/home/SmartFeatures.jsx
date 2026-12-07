import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useParallax } from '../hooks/motion';
import { CheckItem, Icon, Reveal, SectionHead, TextLink } from '../ui/primitives';

/* Parallax panel: children can use var(--sp) to drift at different speeds */
function ParallaxPanel({ className = '', style, children }) {
  const ref = useRef(null);
  useParallax(ref);
  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

const drift = (px) => ({ transform: `translateY(calc(var(--sp, 0) * ${px}px))` });

function Copy({ data, delay = '0s' }) {
  return (
    <Reveal className='rv flex flex-col gap-4 items-start' style={{ '--rv-d': delay }}>
      <span className='text-[14px] font-extrabold text-brand-600'>{data.label}</span>
      <h3 className='m-0 text-[clamp(28px,3.2vw,42px)] leading-[1.18] font-extrabold tracking-[-0.03em] text-ink'>{data.title}</h3>
      <p className='m-0 text-[17px] leading-[1.75] text-body'>{data.text}</p>
      <div className='flex flex-col gap-2.5'>
        {data.points.map((p) => (
          <CheckItem key={p}>{p}</CheckItem>
        ))}
      </div>
      <TextLink to='/#services' className='mt-1 text-ink!'>
        {data.cta}
      </TextLink>
    </Reveal>
  );
}

const SmartFeatures = () => {
  const { t } = useTranslation('home');
  const address = t('smart.address', { returnObjects: true });
  const insights = t('smart.insights', { returnObjects: true });

  return (
    <section id='smart' className='px-5 py-[clamp(64px,9vw,130px)] bg-white'>
      <div className='max-w-[1240px] mx-auto flex flex-col gap-[clamp(48px,7vw,96px)]'>
        <SectionHead eyebrow={t('smart.eyebrow')} title={t('smart.title')} />

        {/* Address accuracy */}
        <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-[clamp(32px,5vw,72px)] items-center'>
          <Copy data={address} />
          <Reveal>
            <ParallaxPanel
              className='rv relative aspect-[5/4] max-[560px]:aspect-[10/11] rounded-[30px] bg-brand-50 overflow-hidden'
              style={{ '--rv-y': '50px', '--rv-d': '.1s' }}
            >
              <div className='absolute inset-0 bg-[radial-gradient(rgba(14,165,233,.14)_1.5px,transparent_1.7px)] bg-[length:24px_24px]' />
              <div
                className='absolute inset-x-[12%] top-[16%] p-[18px] rounded-[20px] bg-white shadow-[0_24px_50px_rgba(2,132,199,.14)] flex flex-col gap-3'
                style={drift(-30)}
              >
                <span className='text-[12.5px] font-extrabold text-mute'>{address.field}</span>
                <span className='flex items-center gap-2.5 h-[46px] px-3 rounded-xl border-[1.5px] border-brand-400 shadow-[0_0_0_3px_#e0f2fe] text-[15px] font-semibold text-ink'>
                  <Icon name='location_on' size={19} className='text-brand-600' />
                  {address.value}
                  <span className='w-[1.5px] h-[18px] bg-brand-600 animate-[moBlink_1s_steps(1)_infinite]' />
                </span>
                <span className='flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-brand-50 text-[14px] font-semibold text-brand-700'>
                  <Icon name='lightbulb' size={18} />
                  {address.suggest}
                </span>
              </div>
              <div className='absolute start-[6%] bottom-[16%]' style={drift(-70)}>
                <span className='flex items-center gap-2 px-3.5 py-2.5 rounded-[14px] bg-ok text-white text-[14px] font-bold shadow-[0_16px_34px_rgba(21,128,61,.35)] whitespace-nowrap animate-[moFloat_6s_ease-in-out_infinite]'>
                  <Icon name='verified' size={18} />
                  {address.verified}
                </span>
              </div>
              <div className='absolute end-[6%] bottom-[8%]' style={drift(-110)}>
                <span className='flex items-center gap-2 px-3.5 py-2.5 rounded-[14px] bg-white text-ink text-[14px] font-bold shadow-[0_16px_34px_rgba(15,23,42,.14)] whitespace-nowrap animate-[moFloat_7s_ease-in-out_1s_infinite]'>
                  <Icon name='smartphone' size={18} className='text-brand-600' />
                  {address.phoneOk}
                </span>
              </div>
            </ParallaxPanel>
          </Reveal>
        </div>

        {/* Shipping insights */}
        <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-[clamp(32px,5vw,72px)] items-center'>
          <Reveal className='-order-1'>
            <ParallaxPanel
              className='rv relative aspect-[5/4] max-[560px]:aspect-[10/11] rounded-[30px] bg-ink overflow-hidden'
              style={{ '--rv-y': '50px' }}
            >
              <div className='absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_30%_0%,rgba(14,165,233,.5),rgba(14,165,233,0))]' />
              <div
                className='absolute inset-x-[8%] top-[12%] p-[18px] rounded-[20px] bg-white/[.06] border border-white/10'
                style={drift(-24)}
              >
                <span className='flex justify-between items-baseline gap-2.5'>
                  <span className='text-[13px] font-bold text-mist'>{insights.rate}</span>
                  <span dir='ltr' className='text-[28px] font-extrabold text-white'>
                    98.2%
                  </span>
                </span>
                <svg viewBox='0 0 300 90' className='w-full h-auto mt-2' aria-hidden='true'>
                  <defs>
                    <linearGradient id='insightFill' x1='0' y1='0' x2='0' y2='1'>
                      <stop offset='0%' stopColor='#38bdf8' stopOpacity='.45' />
                      <stop offset='100%' stopColor='#38bdf8' stopOpacity='0' />
                    </linearGradient>
                  </defs>
                  <path d='M0 70 C 30 60, 50 66, 75 52 S 120 40, 150 44 S 200 22, 225 28 S 270 12, 300 8 L 300 90 L 0 90 Z' fill='url(#insightFill)' />
                  <path
                    d='M0 70 C 30 60, 50 66, 75 52 S 120 40, 150 44 S 200 22, 225 28 S 270 12, 300 8'
                    fill='none'
                    stroke='#7dd3fc'
                    strokeWidth='3'
                    strokeLinecap='round'
                    strokeDasharray='420'
                    strokeDashoffset='420'
                    style={{ animation: 'drawLine 2.2s cubic-bezier(.16,1,.3,1) .4s forwards' }}
                  />
                </svg>
              </div>
              <div className='absolute start-[8%] bottom-[10%]' style={drift(-60)}>
                <div className='px-3.5 py-3 rounded-2xl bg-white shadow-[0_18px_40px_rgba(0,0,0,.3)] flex flex-col gap-0.5 animate-[moFloat_6s_ease-in-out_infinite]'>
                  <span className='text-[12px] font-bold text-mute'>{insights.topCity}</span>
                  <span className='text-[17px] font-extrabold text-ink'>{insights.topCityValue}</span>
                </div>
              </div>
              <div className='absolute end-[8%] bottom-[16%] max-[560px]:bottom-[27%]' style={drift(-100)}>
                <div className='flex items-center gap-2.5 px-3.5 py-3 rounded-2xl bg-brand-600 text-white shadow-[0_18px_40px_rgba(14,165,233,.4)] animate-[moFloat_7s_ease-in-out_1.2s_infinite]'>
                  <span className='w-10 h-10 rounded-[10px] bg-white text-brand-600 flex items-center justify-center'>
                    <Icon name='speed' size={22} />
                  </span>
                  <span className='flex flex-col'>
                    <span className='text-[12px] font-bold text-brand-100'>{insights.bestRoute}</span>
                    <span className='text-[15px] font-extrabold'>{insights.bestRouteValue}</span>
                  </span>
                </div>
              </div>
            </ParallaxPanel>
          </Reveal>
          <Copy data={insights} delay='.1s' />
        </div>
      </div>
    </section>
  );
};

export default SmartFeatures;
