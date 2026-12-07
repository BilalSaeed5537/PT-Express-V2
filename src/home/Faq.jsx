import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Icon, Reveal } from '../ui/primitives';

const Faq = () => {
  const { t } = useTranslation('home');
  const items = t('faq.items', { returnObjects: true });
  const [open, setOpen] = useState(0);

  return (
    <section id='faq' className='px-5 py-[clamp(64px,9vw,130px)] bg-white border-t border-line-soft'>
      <div className='max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] gap-[clamp(28px,5vw,72px)] items-start'>
        <Reveal className='rv lg:sticky top-24 flex flex-col gap-3'>
          <span className='text-[14px] font-extrabold uppercase tracking-[.07em] text-brand-600'>{t('faq.eyebrow')}</span>
          <h2 className='m-0 text-[clamp(34px,4.6vw,58px)] leading-[1.12] font-extrabold tracking-[-0.03em] text-ink [text-wrap:balance]'>
            {t('faq.title')}
          </h2>
          <p className='m-0 text-[17px] leading-[1.7] text-body max-w-[440px]'>{t('faq.text')}</p>
        </Reveal>

        <Reveal className='rv flex flex-col border-t border-line' style={{ '--rv-d': '.1s' }}>
          {items.map((item, i) => {
            const on = open === i;
            const id = `faq-${i}`;
            return (
              <div key={i} className='border-b border-line'>
                <h3 className='m-0 [font:inherit]'>
                  <button
                    type='button'
                    aria-expanded={on}
                    aria-controls={id}
                    onClick={() => setOpen(on ? -1 : i)}
                    className={`w-full min-h-[68px] flex items-center justify-between gap-4 py-4 text-start text-[17px] font-bold cursor-pointer transition-colors duration-[250ms] hover:text-brand-600 ${
                      on ? 'text-brand-600' : 'text-ink'
                    }`}
                  >
                    <span>{item.q}</span>
                    <span
                      className={`shrink-0 w-[34px] h-[34px] rounded-[10px] flex items-center justify-center transition-[background-color,color] duration-[250ms] ${
                        on ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-600'
                      }`}
                    >
                      <Icon name='add' size={20} className={`transition-transform duration-300 ${on ? 'rotate-45' : ''}`} />
                    </span>
                  </button>
                </h3>
                <div
                  id={id}
                  className={`grid transition-[grid-template-rows] duration-[400ms] ease-expo ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className='overflow-hidden min-h-0'>
                    <p className='m-0 pb-[22px] text-[16px] leading-[1.75] text-body max-w-[640px] [text-wrap:pretty]'>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};

export default Faq;
