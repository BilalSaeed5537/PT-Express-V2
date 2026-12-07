import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IMAGES } from '../data/images';
import { Icon, Photo, Reveal, SectionHead } from '../ui/primitives';

const TABS = [
  { icon: 'shopping_bag', image: IMAGES.onlineStore },
  { icon: 'storefront', image: IMAGES.retailAisle },
  { icon: 'apartment', image: IMAGES.teamMeeting },
  { icon: 'directions_boat', image: IMAGES.containerShip },
];

const Audience = () => {
  const { t } = useTranslation('home');
  const items = t('audience.items', { returnObjects: true });
  const [active, setActive] = useState(0);

  return (
    <section id='audience' className='px-5 py-[clamp(64px,9vw,130px)] bg-white'>
      <div className='max-w-[1240px] mx-auto flex flex-col gap-9'>
        <SectionHead
          align='start'
          className='max-w-[760px]'
          eyebrow={t('audience.eyebrow')}
          title={t('audience.title')}
          text={t('audience.text')}
        />

        <Reveal className='rv grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-5' style={{ '--rv-y': '40px' }}>
          <div role='tablist' className='flex flex-row lg:flex-col gap-2 overflow-x-auto no-scrollbar p-1.5 pb-6 -m-1.5 -mb-6'>
            {items.map((item, i) => {
              const on = i === active;
              return (
                <button
                  key={i}
                  type='button'
                  role='tab'
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={`shrink-0 flex items-center gap-3.5 min-h-[72px] px-4 py-3 rounded-[20px] text-[16px] font-bold text-start whitespace-nowrap cursor-pointer transition-[background-color,box-shadow,color] duration-[350ms] ${
                    on ? 'bg-white text-ink shadow-[0_16px_36px_rgba(15,23,42,.08),0_0_0_1px_#cbd5e1]' : 'text-body hover:text-ink'
                  }`}
                >
                  <span
                    className={`w-11 h-11 rounded-[13px] flex items-center justify-center shrink-0 transition-colors duration-[350ms] ${
                      on ? 'bg-brand-600 text-white' : 'bg-brand-100 text-brand-600'
                    }`}
                  >
                    <Icon name={TABS[i % TABS.length].icon} size={22} />
                  </span>
                  {item.tab}
                </button>
              );
            })}
          </div>

          <div className='grid rounded-[30px] bg-white shadow-[0_0_0_1px_#e2e8f0] overflow-hidden'>
            {items.map((item, i) => {
              const on = i === active;
              return (
                <div
                  key={i}
                  aria-hidden={!on}
                  className='[grid-area:1/1] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] transition-opacity duration-[600ms]'
                  style={{ opacity: on ? 1 : 0, pointerEvents: on ? 'auto' : 'none' }}
                >
                  <div className='relative min-h-[260px] overflow-hidden'>
                    <Photo
                      src={TABS[i % TABS.length].image}
                      alt={item.title}
                      icon={TABS[i % TABS.length].icon}
                      className='absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-expo'
                      style={{ transform: on ? 'scale(1.04)' : 'scale(1.12)' }}
                    />
                  </div>
                  <div
                    className='flex flex-col gap-4 p-[clamp(22px,3vw,36px)] transition-transform duration-700 ease-expo delay-100'
                    style={{ transform: on ? 'translateY(0)' : 'translateY(20px)' }}
                  >
                    <h3 className='m-0 text-[clamp(24px,2.6vw,32px)] leading-[1.22] font-extrabold text-ink'>{item.title}</h3>
                    <p className='m-0 text-[16px] leading-[1.7] text-body'>{item.text}</p>
                    <span className='text-[12px] font-extrabold uppercase tracking-[.07em] text-mute'>{t('audience.recommended')}</span>
                    <div className='flex flex-wrap gap-2'>
                      {item.chips.map((c) => (
                        <span key={c} className='px-3 py-2 rounded-full bg-brand-50 text-brand-700 text-[13.5px] font-bold'>
                          {c}
                        </span>
                      ))}
                    </div>
                    <span className='text-[12px] font-extrabold uppercase tracking-[.07em] text-mute mt-1'>{t('audience.outcomes')}</span>
                    <div className='flex flex-col gap-2'>
                      {item.outcomes.map((o) => (
                        <span key={o} className='flex items-center gap-2.5 text-[15px] font-bold text-ink'>
                          <span className='w-[26px] h-[26px] rounded-lg bg-ok-soft text-ok flex items-center justify-center'>
                            <Icon name='trending_up' size={17} />
                          </span>
                          {o}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Audience;
