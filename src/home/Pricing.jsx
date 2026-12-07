import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PLANS, POPULAR_PLAN } from '../data/plans';
import { Arrow, Icon, Reveal, SectionHead, SmartLink } from '../ui/primitives';
import { BillingSwitch } from './Savings';

const Pricing = () => {
  const { t } = useTranslation('home');
  const plans = t('pricing.plans', { returnObjects: true });
  const [yearly, setYearly] = useState(false);

  return (
    <section id='pricing' className='px-5 py-[clamp(64px,9vw,130px)] bg-white'>
      <div className='max-w-[1240px] mx-auto flex flex-col gap-9'>
        <SectionHead
          align='start'
          className='max-w-[720px]'
          eyebrow={t('pricing.eyebrow')}
          title={t('pricing.title')}
          text={t('pricing.text')}
        />

        <div className='flex justify-center'>
          <BillingSwitch
            yearly={yearly}
            onChange={setYearly}
            labels={{ monthly: t('pricing.monthly'), yearly: t('pricing.yearly'), discount: t('pricing.discount') }}
          />
        </div>

        <Reveal className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4'>
          {PLANS.map((plan, i) => {
            const copy = plans[i] || {};
            const popular = i === POPULAR_PLAN;
            const price = yearly ? plan.yearly : plan.monthly;
            return (
              <div
                key={plan.id}
                className={`rv relative flex flex-col gap-[18px] p-[26px] rounded-3xl ${
                  popular
                    ? 'bg-white shadow-[0_24px_60px_rgba(2,132,199,.16),0_0_0_2px_#0ea5e9]'
                    : 'bg-paper shadow-[0_0_0_1px_#e2e8f0] hover:shadow-[0_18px_40px_rgba(2,132,199,.1),0_0_0_1px_#bae6fd]'
                }`}
                style={{ '--rv-d': `${i * 0.08}s` }}
              >
                {popular && (
                  <span className='absolute -top-3 start-6 px-3 py-1 rounded-full bg-brand-600 text-white text-[12px] font-extrabold shadow-[0_8px_20px_-6px_rgba(2,132,199,.7)]'>
                    {t('pricing.popular')}
                  </span>
                )}
                <div className='flex flex-col gap-1'>
                  <h3 className='m-0 text-[20px] font-extrabold text-ink'>{copy.name}</h3>
                  <span className='text-[14px] text-mute'>{copy.desc}</span>
                </div>
                <div className='flex flex-col gap-1.5'>
                  <span className='flex items-baseline gap-2 flex-wrap'>
                    <span
                      key={`${plan.id}-${yearly}`}
                      dir='ltr'
                      className='text-[clamp(36px,3.4vw,44px)] font-extrabold leading-none tracking-[-.03em] text-ink tabular-nums animate-[stepIn_.4s_ease-out_both]'
                    >
                      {price.toLocaleString('en-US')}
                    </span>
                    <span className='text-[14px] font-bold text-mute'>{t('pricing.perMonth')}</span>
                  </span>
                  <span className='text-[13.5px] text-mute'>{yearly ? copy.noteY : copy.noteM}</span>
                </div>
                <div className='flex flex-col gap-2.5 pt-[18px] border-t border-line'>
                  {(copy.features || []).map((f) => (
                    <span key={f} className='flex items-start gap-2.5 text-[14.5px] font-semibold text-ink-2 leading-normal'>
                      <span className='w-[22px] h-[22px] rounded-[7px] bg-brand-100 text-brand-600 flex items-center justify-center shrink-0'>
                        <Icon name='check' size={16} />
                      </span>
                      {f}
                    </span>
                  ))}
                </div>
                <SmartLink
                  to='/create-account'
                  className={`mt-auto h-[50px] rounded-[13px] text-[15px] font-bold flex items-center justify-center gap-2 transition-colors ${
                    popular
                      ? 'bg-brand-600 text-white hover:bg-brand-700'
                      : 'border border-line-2 bg-white text-ink hover:border-brand-400 hover:text-brand-600'
                  }`}
                >
                  {copy.cta}
                </SmartLink>
              </div>
            );
          })}

          {/* Large businesses */}
          <div
            className='rv relative flex flex-col gap-3.5 p-[26px] rounded-3xl bg-ink text-white overflow-hidden'
            style={{ '--rv-d': '.24s' }}
          >
            <div
              aria-hidden='true'
              className='absolute end-[-30%] top-[-40%] w-[90%] h-[90%] pointer-events-none bg-[radial-gradient(closest-side,rgba(14,165,233,.5),rgba(14,165,233,0))]'
            />
            <span className='relative self-start px-3 py-[5px] rounded-full bg-brand-300/15 text-brand-300 text-[13px] font-extrabold'>
              {t('pricing.custom.badge')}
            </span>
            <span className='relative text-[24px] font-extrabold leading-tight'>{t('pricing.custom.title')}</span>
            <span className='relative text-[15px] leading-[1.65] text-mist flex-1'>{t('pricing.custom.text')}</span>
            <SmartLink
              to='/contact'
              className='relative h-[50px] rounded-[13px] bg-white text-ink text-[15px] font-extrabold flex items-center justify-center gap-2 hover:text-brand-600'
            >
              {t('pricing.custom.cta')}
              <Arrow />
            </SmartLink>
            <SmartLink
              to='/contact'
              className='relative min-h-11 flex items-center justify-center text-[14.5px] font-bold text-brand-300 hover:text-white'
            >
              {t('pricing.custom.quote')}
            </SmartLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Pricing;
