import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFitScale } from '../hooks/motion';
import { BtnBrand, BtnDark, Icon, Reveal, SectionHead, TextLink } from '../ui/primitives';
import { BookingMock, DashboardMock, TrackingMock } from './DemoMocks';

const MOCKS = [DashboardMock, TrackingMock, BookingMock];
const CANVAS_W = 900;
const CANVAS_H = 591;
const CHANNEL_ICONS = ['language', 'smartphone', 'api', 'table_view'];

/** Scales a fixed 900 × 591 mock-up to the width of its frame. */
function FitCanvas({ children }) {
  const ref = useRef(null);
  useFitScale(ref, CANVAS_W);
  return (
    <div ref={ref} className='absolute inset-0 overflow-hidden'>
      <div
        className='absolute top-0 start-0 origin-top-left rtl:origin-top-right'
        style={{ width: CANVAS_W, height: CANVAS_H, transform: 'scale(var(--k, .7))' }}
      >
        {children}
      </div>
    </div>
  );
}

const Demos = () => {
  const { t } = useTranslation('home');
  const tabs = t('demos.tabs', { returnObjects: true });
  const channels = t('demos.connect.channels', { returnObjects: true });
  const [active, setActive] = useState(0);

  return (
    <section id='demos' className='px-5 py-[clamp(64px,9vw,130px)] bg-brand-50'>
      <div className='max-w-[1240px] mx-auto flex flex-col gap-8'>
        <SectionHead eyebrow={t('demos.eyebrow')} title={t('demos.title')} text={t('demos.subtitle')} />

        {/* Tabs */}
        <div className='flex justify-start md:justify-center overflow-x-auto no-scrollbar'>
          <div role='tablist' className='flex gap-1.5 p-1.5 rounded-[18px] bg-white/60 shadow-[0_0_0_1px_#e0f2fe] shrink-0'>
            {tabs.map((tab, i) => {
              const on = i === active;
              return (
                <button
                  key={i}
                  type='button'
                  role='tab'
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={`h-12 px-5 rounded-[13px] text-[15px] font-bold whitespace-nowrap cursor-pointer transition-[background-color,color,box-shadow] duration-300 ${
                    on ? 'bg-white text-brand-600 shadow-[0_8px_22px_rgba(2,132,199,.12),0_0_0_1px_#bae6fd]' : 'text-body hover:text-ink'
                  }`}
                >
                  {tab.tab}
                </button>
              );
            })}
          </div>
        </div>

        <Reveal
          className='rv grid grid-cols-1 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] gap-[clamp(28px,4vw,56px)] items-center'
          style={{ '--rv-y': '40px' }}
        >
          {/* Browser frame */}
          <div className='min-w-0 rounded-[22px] bg-white shadow-[0_40px_90px_rgba(2,132,199,.16),0_0_0_1px_#cbd5e1] overflow-hidden'>
            <div className='h-[42px] flex items-center gap-3 px-3.5 bg-paper border-b border-line'>
              <span dir='ltr' className='flex gap-1.5'>
                <span className='w-2.5 h-2.5 rounded-full bg-[#fda4af]' />
                <span className='w-2.5 h-2.5 rounded-full bg-[#fcd34d]' />
                <span className='w-2.5 h-2.5 rounded-full bg-[#86efac]' />
              </span>
              <span
                dir='ltr'
                className='flex-1 max-w-[320px] mx-auto h-[26px] rounded-lg bg-white shadow-[0_0_0_1px_#e2e8f0] flex items-center justify-center gap-1.5 font-mono text-[11.5px] text-mute truncate px-2'
              >
                <Icon name='lock' size={12} />
                {tabs[active]?.url}
              </span>
              <span className='w-[46px]' />
            </div>
            <div className='relative grid aspect-[16/10.5] bg-paper'>
              {MOCKS.map((Mock, i) => {
                const on = i === active;
                const before = i < active;
                return (
                  <div
                    key={i}
                    aria-hidden={!on}
                    className='[grid-area:1/1] relative overflow-hidden transition-[opacity,transform] duration-[500ms,700ms] ease-expo'
                    style={{
                      opacity: on ? 1 : 0,
                      pointerEvents: on ? 'auto' : 'none',
                      transform: on ? 'translateX(0)' : `translateX(${before ? -40 : 40}px)`,
                    }}
                  >
                    <FitCanvas>
                      <Mock />
                    </FitCanvas>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Copy for the open tab */}
          <div className='grid'>
            {tabs.map((tab, i) => {
              const on = i === active;
              const before = i < active;
              return (
                <div
                  key={i}
                  aria-hidden={!on}
                  className='[grid-area:1/1] flex flex-col gap-4 items-start transition-[opacity,transform] duration-[500ms,700ms] ease-expo delay-100'
                  style={{
                    opacity: on ? 1 : 0,
                    pointerEvents: on ? 'auto' : 'none',
                    transform: on ? 'translateX(0)' : `translateX(${before ? -50 : 50}px)`,
                  }}
                >
                  <span className='text-[14px] font-extrabold text-brand-600'>{tab.tab}</span>
                  <h3 className='m-0 text-[clamp(28px,3vw,40px)] leading-[1.18] font-extrabold tracking-[-0.03em] text-ink'>
                    {tab.title}
                  </h3>
                  <p className='m-0 text-[17px] leading-[1.75] text-body'>{tab.text}</p>
                  <BtnBrand to='/contact' tabIndex={on ? 0 : -1}>
                    {t('demos.cta')}
                  </BtnBrand>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Ship your way */}
        <Reveal className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-[clamp(28px,4vw,56px)] items-center mt-[clamp(24px,4vw,48px)]'>
          <div className='rv flex flex-col gap-4 items-start'>
            <span className='text-[14px] font-extrabold uppercase tracking-[.07em] text-brand-600'>{t('demos.connect.eyebrow')}</span>
            <h3 className='m-0 text-[clamp(28px,3vw,40px)] leading-[1.18] font-extrabold tracking-[-0.03em] text-ink [text-wrap:balance]'>
              {t('demos.connect.title')}
            </h3>
            <p className='m-0 text-[17px] leading-[1.75] text-body max-w-[520px]'>{t('demos.connect.text')}</p>
            <BtnDark to='/create-account' className='mt-1'>
              {t('demos.connect.cta')}
            </BtnDark>
          </div>
          <div
            className='rv flex flex-col gap-5 p-[clamp(20px,3vw,28px)] rounded-3xl bg-white shadow-[0_24px_60px_rgba(2,132,199,.10),0_0_0_1px_#e0f2fe]'
            style={{ '--rv-d': '.1s' }}
          >
            <div className='flex flex-wrap gap-2.5'>
              {channels.map((ch, i) => (
                <span
                  key={ch}
                  className='flex items-center gap-2.5 h-[52px] ps-2 pe-4 rounded-[14px] bg-paper shadow-[0_0_0_1px_#e2e8f0] transition-[box-shadow,transform] duration-300 hover:shadow-[0_12px_26px_rgba(2,132,199,.12),0_0_0_1px_#7dd3fc] hover:-translate-y-0.5'
                >
                  <span className='w-9 h-9 rounded-[10px] bg-white shadow-[0_0_0_1px_#e2e8f0] text-brand-600 flex items-center justify-center'>
                    <Icon name={CHANNEL_ICONS[i % CHANNEL_ICONS.length]} size={20} />
                  </span>
                  <span className='text-[15px] font-bold text-ink whitespace-nowrap'>{ch}</span>
                </span>
              ))}
            </div>
            <div className='flex flex-col gap-2 pt-5 border-t border-line'>
              <span className='flex items-center gap-2.5 text-[18px] font-extrabold text-ink'>
                <span className='w-[34px] h-[34px] rounded-[10px] bg-ink text-brand-300 flex items-center justify-center shrink-0'>
                  <Icon name='integration_instructions' size={19} />
                </span>
                {t('demos.connect.ownTitle')}
              </span>
              <span className='text-[15px] leading-[1.65] text-body'>{t('demos.connect.ownText')}</span>
              <TextLink to='/contact' className='self-start min-h-11'>
                {t('demos.connect.ownCta')}
              </TextLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Demos;
