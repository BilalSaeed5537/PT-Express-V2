import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IMAGES } from '../data/images';
import { Arrow, Icon, Photo, Reveal, SectionHead, SmartLink } from '../ui/primitives';

const STORY_MS = 6500;

const STORIES = [
  { image: IMAGES.truckHighway, icon: 'local_shipping', to: '/#services', fallback: 'local_shipping' },
  { image: IMAGES.parcels, icon: 'bolt', to: '/#platform', fallback: 'package_2' },
  { image: IMAGES.forklift, icon: 'warehouse', to: '/#services', fallback: 'warehouse' },
  { image: IMAGES.trackingDevices, icon: 'my_location', to: '/tracking', fallback: 'my_location' },
];

/**
 * Auto-playing "stories": a new story every 6.5 s with a progress bar on its tab.
 * Hovering the card pauses it; tabs and arrows jump straight to a story.
 */
const FeatureStories = () => {
  const { t } = useTranslation('home');
  const items = t('features.items', { returnObjects: true });
  const count = items.length;

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the progress bar animation

  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(() => {
      setActive((a) => (a + 1) % count);
      setCycle((c) => c + 1);
    }, STORY_MS);
    return () => clearTimeout(id);
  }, [active, paused, count, cycle]);

  const go = (n) => {
    setActive((n + count) % count);
    setCycle((c) => c + 1);
  };

  return (
    <section id='features' className='px-5 py-[clamp(56px,7vw,96px)] bg-brand-50'>
      <SectionHead eyebrow={t('features.eyebrow')} title={t('features.title')} className='max-w-[1240px] mb-[clamp(28px,4vw,44px)]' />

      <Reveal
        className='rv max-w-[1240px] mx-auto rounded-[32px] bg-white shadow-[0_30px_80px_rgba(2,132,199,.10),0_0_0_1px_#e0f2fe] overflow-hidden'
        style={{ '--rv-y': '40px' }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))]'>
          {/* Photos */}
          <div className='relative grid min-h-[clamp(280px,32vw,420px)] bg-brand-100 overflow-hidden'>
            {STORIES.map((s, i) => {
              const on = i === active;
              const before = i < active;
              return (
                <div
                  key={i}
                  aria-hidden={!on}
                  className='[grid-area:1/1] relative transition-[opacity,transform] duration-[700ms,900ms] ease-expo'
                  style={{
                    opacity: on ? 1 : 0,
                    transform: on ? 'translateX(0) scale(1)' : `translateX(${before ? -40 : 40}px) scale(1.04)`,
                  }}
                >
                  <Photo src={s.image} alt={items[i]?.tab} icon={s.fallback} className='absolute inset-0 w-full h-full object-cover' />
                  <div className='absolute inset-0 bg-[linear-gradient(0deg,rgba(15,23,42,.45),rgba(15,23,42,0)_55%)]' />
                  <div
                    className='absolute bottom-5 start-5 flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/95 shadow-[0_16px_36px_rgba(15,23,42,.25)] transition-[opacity,transform] duration-[600ms,800ms] ease-expo delay-300'
                    style={{ opacity: on ? 1 : 0, transform: on ? 'translateY(0)' : 'translateY(18px)' }}
                  >
                    <span className='w-[38px] h-[38px] rounded-[11px] bg-brand-600 text-white flex items-center justify-center'>
                      <Icon name={s.icon} size={20} />
                    </span>
                    <span className='flex flex-col'>
                      <span className='text-[12.5px] font-bold text-mute'>{items[i]?.chipLabel}</span>
                      <span className='text-[17px] font-extrabold text-ink'>{items[i]?.chipValue}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Copy */}
          <div className='relative grid p-[clamp(26px,4vw,52px)]'>
            {items.map((item, i) => {
              const on = i === active;
              return (
                <div
                  key={i}
                  aria-hidden={!on}
                  className='[grid-area:1/1] flex flex-col gap-4 items-start justify-center transition-[opacity,transform] duration-[600ms,800ms] ease-expo delay-150'
                  style={{
                    opacity: on ? 1 : 0,
                    pointerEvents: on ? 'auto' : 'none',
                    transform: on ? 'translateY(0)' : 'translateY(18px)',
                  }}
                >
                  <span className='inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 text-brand-700 text-[13.5px] font-bold'>
                    <span dir='ltr' className='font-mono'>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {item.tab}
                  </span>
                  <h3 className='m-0 text-[clamp(28px,3.4vw,44px)] leading-[1.18] font-extrabold tracking-[-0.03em] text-ink [text-wrap:balance]'>
                    {item.title}
                  </h3>
                  <p className='m-0 text-[17px] leading-[1.7] text-body max-w-[460px]'>{item.text}</p>
                  <SmartLink
                    to={STORIES[i].to}
                    tabIndex={on ? 0 : -1}
                    className='inline-flex items-center gap-2 h-[50px] px-[22px] rounded-[13px] bg-ink text-white font-bold text-[15px] whitespace-nowrap mt-1 transition-colors hover:bg-brand-600'
                  >
                    {item.cta}
                    <Arrow />
                  </SmartLink>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tabs with progress bars + arrows */}
        <div className='flex border-t border-line'>
          <div className='flex-1 grid' style={{ gridTemplateColumns: `repeat(${count}, minmax(0,1fr))` }}>
            {items.map((item, i) => {
              const on = i === active;
              return (
                <button
                  key={i}
                  type='button'
                  onClick={() => go(i)}
                  aria-label={item.tab}
                  className={`relative min-h-16 px-4 border-e border-line flex items-center gap-2.5 text-[14px] font-bold cursor-pointer text-start overflow-hidden transition-colors duration-300 ${
                    on ? 'text-ink' : 'text-mute hover:text-ink-2'
                  }`}
                >
                  <Icon name={STORIES[i].icon} size={20} className={on ? 'text-brand-600' : ''} />
                  <span className='truncate max-[760px]:hidden'>{item.tab}</span>
                  <span className={`absolute top-0 start-0 h-[3px] ${i < active ? 'w-full bg-brand-300' : 'w-0'}`} />
                  {on && (
                    <span
                      key={cycle}
                      className='absolute top-0 start-0 h-[3px] bg-brand-600'
                      style={{
                        width: paused ? '100%' : '0%',
                        animation: paused ? 'none' : `storyBar ${STORY_MS}ms linear forwards`,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <div className='flex'>
            <button
              type='button'
              onClick={() => go(active - 1)}
              aria-label={t('features.prev')}
              className='w-16 border-e border-line text-ink cursor-pointer flex items-center justify-center hover:text-brand-600 hover:bg-brand-50'
            >
              <Icon name='arrow_back' size={20} flip />
            </button>
            <button
              type='button'
              onClick={() => go(active + 1)}
              aria-label={t('features.next')}
              className='w-16 text-ink cursor-pointer flex items-center justify-center hover:text-brand-600 hover:bg-brand-50'
            >
              <Icon name='arrow_forward' size={20} flip />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default FeatureStories;
