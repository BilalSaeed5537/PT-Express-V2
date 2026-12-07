import React from 'react';
import { useTranslation } from 'react-i18next';
import { Arrow, Reveal, SmartLink } from '../ui/primitives';

const FinalCta = () => {
  const { t } = useTranslation('home');

  return (
    <section className='px-4 pb-[clamp(56px,7vw,96px)] bg-white'>
      <Reveal className='rv-scale relative overflow-hidden max-w-[1240px] mx-auto rounded-[36px] bg-[linear-gradient(135deg,#075985,#0284c7_50%,#38bdf8)] text-white px-[clamp(22px,5vw,64px)] py-[clamp(48px,7vw,96px)] text-center'>
        <div
          aria-hidden='true'
          className='absolute inset-0 pointer-events-none bg-[radial-gradient(rgba(255,255,255,.13)_1.5px,transparent_1.7px)] bg-[length:28px_28px] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,transparent_30%,#000)]'
        />
        <span
          aria-hidden='true'
          className='absolute top-[12%] start-[8%] w-16 h-16 rounded-[18px] bg-white/[.12] border border-white/25 animate-[moFloatB_8s_ease-in-out_infinite] max-[560px]:hidden'
        />
        <span
          aria-hidden='true'
          className='absolute bottom-[14%] start-[16%] w-[34px] h-[34px] rounded-[10px] bg-brand-200 animate-[moFloatB_6s_ease-in-out_1s_infinite] max-[560px]:hidden'
        />
        <span
          aria-hidden='true'
          className='absolute top-[18%] end-[12%] w-11 h-11 rounded-[13px] bg-ink/25 animate-[moFloatB_7s_ease-in-out_.5s_infinite] max-[560px]:hidden'
        />
        <span
          aria-hidden='true'
          className='absolute -bottom-[10%] -end-[3%] w-[min(300px,38%)] aspect-square rounded-[48px] bg-white/[.08] rotate-[-12deg] pointer-events-none'
        />

        <div className='relative flex flex-col items-center gap-5'>
          <h2 className='m-0 max-w-[820px] text-[clamp(36px,5.4vw,72px)] leading-[1.1] font-extrabold tracking-[-0.03em] [text-wrap:balance]'>
            {t('cta.title')}
          </h2>
          <p className='m-0 max-w-[600px] text-[clamp(17px,1.6vw,20px)] leading-[1.65] text-brand-50'>{t('cta.text')}</p>
          <div className='flex flex-wrap gap-3 justify-center mt-2'>
            <SmartLink
              to='/create-account'
              className='inline-flex items-center gap-2.5 h-[60px] px-8 rounded-2xl bg-white text-brand-700 font-extrabold text-[18px] whitespace-nowrap shadow-[0_20px_44px_rgba(15,23,42,.25)] transition-transform duration-[250ms] hover:-translate-y-[3px]'
            >
              {t('cta.start')}
              <Arrow />
            </SmartLink>
            <SmartLink
              to='/contact'
              className='inline-flex items-center h-[60px] px-7 rounded-2xl border-[1.5px] border-white/40 text-white font-bold text-[17px] whitespace-nowrap transition-colors hover:bg-white/10'
            >
              {t('cta.sales')}
            </SmartLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default FinalCta;
