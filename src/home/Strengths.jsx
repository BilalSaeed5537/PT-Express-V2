import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CountUp, Icon, Reveal, SectionHead } from '../ui/primitives';

const ICONS = ['hub', 'location_city', 'support_agent', 'schedule', 'bolt', 'handshake'];

const Strengths = () => {
  const { t } = useTranslation('home');
  const items = t('strengths.items', { returnObjects: true });
  const [started, setStarted] = useState(false);
  const start = useCallback(() => setStarted(true), []);

  return (
    <section id='why' className='px-5 py-[clamp(64px,9vw,120px)] bg-white'>
      <div className='max-w-[1240px] mx-auto flex flex-col gap-10'>
        <SectionHead eyebrow={t('strengths.eyebrow')} title={t('strengths.title')} />
        <Reveal onEnter={start} className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] gap-3.5'>
          {items.map((item, i) => (
            <div
              key={i}
              className='rv flex flex-col items-center text-center gap-3 px-[22px] py-6 rounded-3xl bg-paper shadow-[0_0_0_1px_#e2e8f0] hover:shadow-[0_18px_40px_rgba(2,132,199,.1),0_0_0_1px_#bae6fd]'
              style={{ '--rv-d': `${i * 0.08}s` }}
            >
              <span className='w-11 h-11 rounded-[13px] bg-brand-100 text-brand-600 flex items-center justify-center'>
                <Icon name={ICONS[i % ICONS.length]} size={22} />
              </span>
              <CountUp
                start={started}
                to={item.count}
                pre={item.pre}
                post={item.post.trim()}
                postClass={/\p{L}/u.test(item.post) ? 'ms-1.5 text-[.42em] tracking-normal' : ''}
                className='text-[clamp(40px,4vw,54px)] font-extrabold leading-none tracking-[-.04em] text-ink tabular-nums'
              />
              <span className='text-[15px] font-semibold text-body'>{item.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default Strengths;
