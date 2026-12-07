import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Icon, Reveal, SectionHead } from '../ui/primitives';

const STEP_ICONS = ['person_add', 'request_quote', 'edit_note', 'local_shipping', 'my_location', 'task_alt'];

const HowItWorks = () => {
  const { t } = useTranslation('home');
  const steps = t('how.steps', { returnObjects: true });
  const total = steps.length;
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <section id='how' className='px-5 py-[clamp(64px,9vw,130px)] bg-white'>
      <div className='max-w-[1240px] mx-auto flex flex-col gap-[clamp(32px,4vw,48px)]'>
        <SectionHead eyebrow={t('how.eyebrow')} title={t('how.title')} />

        <Reveal className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-4'>
          {steps.map((step, i) => (
            <div
              key={i}
              className='rv relative flex flex-col gap-3.5 p-6 rounded-3xl bg-white shadow-[0_0_0_1px_#e0f2fe] overflow-hidden hover:shadow-[0_18px_40px_rgba(2,132,199,.12),0_0_0_1px_#7dd3fc]'
              style={{ '--rv-d': `${i * 0.1}s` }}
            >
              <div className='flex items-center justify-between gap-3'>
                <span className='w-12 h-12 rounded-[14px] bg-brand-600 text-white flex items-center justify-center'>
                  <Icon name={STEP_ICONS[i % STEP_ICONS.length]} size={24} />
                </span>
                <span dir='ltr' className='font-mono text-[13px] font-bold text-mute'>
                  {pad(i + 1)} / {pad(total)}
                </span>
              </div>
              <h3 className='m-0 text-[19px] font-extrabold text-ink'>{step.title}</h3>
              <span className='text-[15px] leading-[1.65] text-body flex-1'>{step.text}</span>
              <span className='block h-1 rounded-sm bg-brand-100 overflow-hidden'>
                <span
                  className='block h-full rounded-sm bg-gradient-to-r from-brand-600 to-brand-400 rtl:bg-gradient-to-l'
                  style={{
                    width: `calc(var(--in, 0) * ${Math.round(((i + 1) / total) * 100)}%)`,
                    transition: `width 1.2s cubic-bezier(.16,1,.3,1) ${i * 0.1}s`,
                  }}
                />
              </span>
            </div>
          ))}
        </Reveal>

        <Link
          to='/#demos'
          className='self-center inline-flex items-center gap-2.5 min-h-11 px-1.5 text-[15.5px] font-extrabold text-brand-600 hover:text-brand-700'
        >
          {t('how.cta')}
          <span className='w-[34px] h-[34px] rounded-full bg-brand-100 flex items-center justify-center'>
            <Icon name='arrow_downward' size={18} />
          </span>
        </Link>
      </div>
    </section>
  );
};

export default HowItWorks;
