import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Icon, Reveal } from '../ui/primitives';

const AUTOPLAY_MS = 7000;

const Testimonials = () => {
  const { t } = useTranslation('home');
  const items = t('testimonials.items', { returnObjects: true });
  const count = items.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = setTimeout(() => setActive((a) => (a + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [active, paused, count]);

  const go = (n) => setActive((n + count) % count);

  return (
    <section id='customers' className='px-5 py-[clamp(64px,9vw,130px)] bg-brand-50 overflow-hidden'>
      <div className='max-w-[1240px] mx-auto flex flex-col gap-9'>
        <div className='flex items-end justify-between gap-5 flex-wrap'>
          <Reveal className='rv flex flex-col gap-3 items-start text-start'>
            <span className='text-[14px] font-extrabold uppercase tracking-[.07em] text-brand-600'>{t('testimonials.eyebrow')}</span>
            <h2 className='m-0 text-[clamp(34px,4.6vw,58px)] leading-[1.12] font-extrabold tracking-[-0.03em] text-ink'>
              {t('testimonials.title')}
            </h2>
          </Reveal>
          <div className='flex gap-2.5'>
            <button
              type='button'
              onClick={() => go(active - 1)}
              aria-label={t('testimonials.prev')}
              className='w-[52px] h-[52px] rounded-2xl border border-brand-200 bg-white text-ink cursor-pointer flex items-center justify-center hover:border-brand-600 hover:text-brand-600'
            >
              <Icon name='arrow_back' size={22} flip />
            </button>
            <button
              type='button'
              onClick={() => go(active + 1)}
              aria-label={t('testimonials.next')}
              className='w-[52px] h-[52px] rounded-2xl bg-brand-600 text-white cursor-pointer flex items-center justify-center hover:bg-brand-700'
            >
              <Icon name='arrow_forward' size={22} flip />
            </button>
          </div>
        </div>

        <Reveal
          className='rv relative'
          style={{ '--rv-y': '40px' }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Stacked cards behind */}
          <div aria-hidden='true' className='absolute top-[18px] -end-3.5 -bottom-3.5 start-3.5 rounded-[32px] bg-brand-200/70' />
          <div aria-hidden='true' className='absolute top-[9px] -end-[7px] -bottom-[7px] start-[7px] rounded-[32px] bg-brand-100' />

          <div className='relative grid rounded-[32px] bg-white shadow-[0_30px_70px_rgba(2,132,199,.12)] overflow-hidden'>
            {items.map((item, i) => {
              const on = i === active;
              return (
                <div
                  key={i}
                  aria-hidden={!on}
                  className='[grid-area:1/1] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] transition-opacity duration-700'
                  style={{ opacity: on ? 1 : 0, pointerEvents: on ? 'auto' : 'none' }}
                >
                  <div className='relative min-h-[260px] bg-gradient-to-br from-brand-100 to-brand-50 flex items-center justify-center overflow-hidden'>
                    <div
                      className='w-[min(240px,60%)] aspect-square rounded-[32px] bg-white shadow-[0_24px_60px_rgba(2,132,199,.16)] flex flex-col items-center justify-center gap-3 transition-transform duration-[6000ms] ease-out'
                      style={{ transform: on ? 'scale(1.06)' : 'scale(1)' }}
                    >
                      <span className='w-20 h-20 rounded-3xl bg-gradient-to-br from-brand-600 to-brand-400 text-white flex items-center justify-center'>
                        <Icon name={item.icon || 'business'} size={40} />
                      </span>
                      <img src='/logo.png' alt='' className='h-8 w-auto opacity-70' />
                    </div>
                  </div>
                  <figure
                    className='m-0 flex flex-col justify-center gap-6 p-[clamp(26px,4vw,52px)] transition-transform duration-[800ms] ease-expo delay-150'
                    style={{ transform: on ? 'translateX(0)' : 'translateX(30px)' }}
                  >
                    <Icon name='format_quote' size={44} fill className='text-brand-300' />
                    <blockquote className='m-0 text-[clamp(21px,2.2vw,30px)] leading-normal font-bold text-ink [text-wrap:pretty]'>
                      {item.quote}
                    </blockquote>
                    <figcaption
                      className='flex items-center gap-3 transition-transform duration-700 ease-expo delay-300'
                      style={{ transform: on ? 'translateY(0)' : 'translateY(16px)' }}
                    >
                      <span className='w-12 h-12 rounded-[15px] bg-gradient-to-br from-brand-700 to-brand-400 text-white flex items-center justify-center font-extrabold text-[19px]'>
                        {item.name?.charAt(0)}
                      </span>
                      <span className='flex flex-col'>
                        <span className='font-extrabold text-ink'>{item.name}</span>
                        <span className='text-[14px] text-mute'>{item.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                </div>
              );
            })}
          </div>
        </Reveal>

        <div className='flex justify-center gap-2'>
          {items.map((_, i) => (
            <button
              key={i}
              type='button'
              aria-label={`${i + 1} / ${count}`}
              aria-current={i === active}
              onClick={() => go(i)}
              className={`h-2 p-0 rounded cursor-pointer transition-[width,background-color] duration-[400ms] ease-expo ${
                i === active ? 'w-8 bg-brand-600' : 'w-2 bg-brand-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
