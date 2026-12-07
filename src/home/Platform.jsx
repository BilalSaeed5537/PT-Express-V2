import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BtnDark, Icon, Reveal, SmartLink } from '../ui/primitives';

const CHIP_ICONS = ['local_shipping', 'bolt', 'flight', 'directions_boat', 'warehouse', 'my_location'];

/* Per tab: card icons, accent colour, glow and where the CTA goes */
const TABS = [
  { icons: ['local_shipping', 'bolt', 'pin_drop', 'event_available'], accent: '#0284c7', glow: '#e0f2fe', cta: '/#top' },
  { icons: ['flight', 'directions_boat', 'description', 'door_front'], accent: '#0369a1', glow: '#dbeafe', cta: '/contact' },
  { icons: ['warehouse', 'inventory_2', 'fact_check', 'assignment_return'], accent: '#0ea5e9', glow: '#e0f2fe', cta: '/#services' },
  { icons: ['request_quote', 'edit_note', 'my_location', 'history'], accent: '#075985', glow: '#e0f2fe', cta: '/create-account' },
];

const Platform = () => {
  const { t } = useTranslation('home');
  const chips = t('platform.chips', { returnObjects: true });
  const tabs = t('platform.tabs', { returnObjects: true });
  const [active, setActive] = useState(0);
  const cfg = TABS[active];
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section id='platform' className='px-5 py-[clamp(64px,9vw,130px)] bg-white'>
      <div className='max-w-[1240px] mx-auto flex flex-col gap-[clamp(36px,5vw,60px)]'>
        <Reveal className='max-w-[820px] mx-auto text-center flex flex-col items-center gap-4'>
          <span className='rv-fade text-[14px] font-extrabold uppercase tracking-[.07em] text-brand-600'>{t('platform.eyebrow')}</span>
          <h2
            className='rv m-0 text-[clamp(36px,5vw,64px)] leading-[1.1] font-extrabold tracking-[-0.03em] text-ink'
            style={{ '--rv-d': '.05s', '--rv-y': '36px' }}
          >
            {t('platform.title')}
          </h2>
          <p
            className='rv m-0 text-[clamp(17px,1.5vw,19px)] leading-[1.75] text-body max-w-[680px]'
            style={{ '--rv-d': '.15s', '--rv-y': '24px' }}
          >
            {t('platform.text')}
          </p>
          <div className='flex flex-wrap gap-2.5 justify-center mt-1.5'>
            {chips.map((chip, i) => (
              <span
                key={chip}
                className='rv flex items-center gap-2 px-3.5 py-[9px] rounded-full bg-white shadow-[0_0_0_1px_#cbd5e1] text-[14.5px] font-bold text-ink'
                style={{ '--rv-d': `${i * 0.07}s`, '--rv-y': '18px' }}
              >
                <Icon name={CHIP_ICONS[i % CHIP_ICONS.length]} size={18} className='text-brand-600' />
                {chip}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal
          className='rv grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)] gap-5 items-start'
          style={{ '--rv-y': '40px' }}
        >
          {/* Side tabs */}
          <div role='tablist' className='flex flex-row lg:flex-col gap-2 overflow-x-auto no-scrollbar'>
            {tabs.map((tab, i) => {
              const on = i === active;
              return (
                <button
                  key={i}
                  type='button'
                  role='tab'
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={`shrink-0 flex items-center gap-3.5 min-h-16 px-[18px] rounded-[18px] border text-[16px] font-bold text-start whitespace-nowrap cursor-pointer transition-[background-color,color,border-color] duration-[350ms] ${
                    on ? 'border-ink bg-ink text-white' : 'border-line-2 bg-transparent text-ink-2 hover:border-brand-300'
                  }`}
                >
                  <span dir='ltr' className={`font-mono text-[13px] transition-colors duration-[350ms] ${on ? 'text-brand-300' : 'text-mute'}`}>
                    {pad(i + 1)}
                  </span>
                  {tab.tab}
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div className='relative grid min-h-[clamp(440px,40vw,520px)] rounded-[30px] bg-white shadow-[0_24px_70px_rgba(15,23,42,.06),0_0_0_1px_#e2e8f0] overflow-hidden'>
            <div
              aria-hidden='true'
              className='absolute end-[-8%] top-[-30%] w-[60%] h-[120%] rounded-full pointer-events-none transition-[background] duration-700'
              style={{ background: `radial-gradient(closest-side, ${cfg.glow}, rgba(255,255,255,0))` }}
            />
            <span
              aria-hidden='true'
              dir='ltr'
              className='absolute end-7 top-[18px] font-extrabold text-[clamp(90px,12vw,170px)] leading-none tracking-[-.05em] text-transparent opacity-[.22] pointer-events-none transition-[-webkit-text-stroke-color] duration-700'
              style={{ WebkitTextStroke: `1.5px ${cfg.accent}` }}
            >
              {pad(active + 1)}
            </span>

            {tabs.map((tab, i) => {
              const on = i === active;
              const icons = TABS[i].icons;
              return (
                <div
                  key={i}
                  aria-hidden={!on}
                  className='[grid-area:1/1] relative flex flex-col gap-[22px] p-[clamp(22px,3.4vw,40px)] transition-[opacity,transform] duration-[500ms,700ms] ease-expo'
                  style={{
                    opacity: on ? 1 : 0,
                    pointerEvents: on ? 'auto' : 'none',
                    transform: on ? 'translateY(0)' : 'translateY(24px)',
                  }}
                >
                  <span dir='ltr' className='self-start font-mono text-[13px] font-bold text-brand-600 bg-brand-100 px-2.5 py-[5px] rounded-lg'>
                    {pad(i + 1)} / {pad(tabs.length)}
                  </span>
                  <div className='flex flex-col gap-2.5 max-w-[560px]'>
                    <h3 className='m-0 text-[clamp(26px,3vw,38px)] leading-[1.2] font-extrabold tracking-[-0.03em] text-ink'>{tab.title}</h3>
                    <p className='m-0 text-[17px] leading-[1.7] text-body'>{tab.text}</p>
                  </div>
                  <div className='grid grid-flow-col auto-cols-[78%] sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-2 overflow-x-auto sm:overflow-visible snap-x snap-mandatory gap-3.5 pb-1 hscroll'>
                    {(tab.cards || []).map((card, k) => (
                      <SmartLink
                        key={card.title}
                        to={TABS[i].cta}
                        tabIndex={on ? 0 : -1}
                        className='group relative flex flex-col gap-3 p-5 rounded-[20px] bg-paper shadow-[0_0_0_1px_#e2e8f0] text-ink snap-start overflow-hidden transition-[opacity,transform,box-shadow,translate] hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(15,23,42,.1),0_0_0_1px_#0ea5e9]'
                        style={{
                          opacity: on ? 1 : 0,
                          transform: on ? 'translateX(0)' : 'translateX(30px)',
                          transitionDuration: '.5s, .65s, .3s, .3s',
                          transitionTimingFunction: 'ease, cubic-bezier(.16,1,.3,1), ease, ease',
                          transitionDelay: on ? `${0.12 + k * 0.07}s, ${0.12 + k * 0.07}s, 0s, 0s` : '0s',
                        }}
                      >
                        <span
                          aria-hidden='true'
                          className='absolute end-[-18px] top-[-18px] w-[76px] h-[76px] rounded-[22px] rotate-[18deg] bg-brand-100'
                        />
                        <span
                          className='relative w-[46px] h-[46px] rounded-[14px] text-white flex items-center justify-center'
                          style={{ background: TABS[i].accent }}
                        >
                          <Icon name={icons[k % icons.length]} size={22} />
                        </span>
                        <span className='relative flex items-center justify-between gap-2.5'>
                          <h4 className='m-0 text-[17px] font-extrabold'>{card.title}</h4>
                          <Icon
                            name='arrow_outward'
                            size={18}
                            flip
                            className='text-mute transition-colors group-hover:text-brand-600'
                          />
                        </span>
                        <span className='text-[14.5px] leading-[1.6] text-body flex-1'>{card.text}</span>
                      </SmartLink>
                    ))}
                  </div>
                  <BtnDark to={TABS[i].cta} tabIndex={on ? 0 : -1} className='self-start'>
                    {tab.cta}
                  </BtnDark>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Platform;
