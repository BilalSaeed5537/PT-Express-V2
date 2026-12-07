import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { isValidSaudiPhone } from '../utils/validation';
import { Icon } from '../ui/primitives';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** "5X XXX XXXX", "05XXXXXXXX" or "+9665XXXXXXXX" → "5XXXXXXXX" */
const normalisePhone = (value) => value.replace(/\D/g, '').replace(/^966/, '').replace(/^0+/, '');

const inputCls =
  'w-full min-w-0 h-[54px] rounded-[13px] border border-line-2 bg-white px-3.5 text-[16px] text-ink outline-none transition-[border-color,box-shadow] focus:border-brand-400 focus:shadow-[0_0_0_3px_#e0f2fe] placeholder:text-mute/60';

function SubmitButton({ ok, children }) {
  return (
    <button
      type='submit'
      aria-disabled={!ok}
      className={`relative overflow-hidden flex-none h-[54px] px-6 rounded-[13px] text-white text-[16px] font-bold whitespace-nowrap transition-[background-color,transform] duration-200 hover:-translate-y-px max-[560px]:flex-[1_1_100%] ${
        ok ? 'bg-brand-600 hover:bg-brand-700 cursor-pointer' : 'bg-brand-300 cursor-not-allowed'
      }`}
    >
      <span
        aria-hidden='true'
        className='absolute inset-y-0 left-0 w-[40%] bg-[linear-gradient(100deg,rgba(255,255,255,0),rgba(255,255,255,.45),rgba(255,255,255,0))] animate-[moSheen_4.5s_ease-in-out_2s_infinite] pointer-events-none'
      />
      <span className='relative'>{children}</span>
    </button>
  );
}

function OrDivider({ label }) {
  return (
    <div className='flex items-center gap-3 text-mute text-[12.5px] font-bold'>
      <span className='flex-1 h-px bg-line' />
      {label}
      <span className='flex-1 h-px bg-line' />
    </div>
  );
}

const SignupCard = ({ className = '', style }) => {
  const { t } = useTranslation('home');
  const navigate = useNavigate();
  const [mode, setMode] = useState('phone');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const phoneDigits = normalisePhone(phone);
  const phoneOk = isValidSaudiPhone(phoneDigits);
  const emailOk = EMAIL_RE.test(email.trim());

  const onPhoneSubmit = (e) => {
    e.preventDefault();
    if (phoneOk) navigate(`/create-account?phone=${phoneDigits}`);
  };
  const onEmailSubmit = (e) => {
    e.preventDefault();
    if (emailOk) navigate(`/create-account?email=${encodeURIComponent(email.trim())}`);
  };

  const switchBtn =
    'h-[50px] rounded-[13px] border border-line-2 bg-white text-ink text-[15px] font-bold cursor-pointer flex items-center justify-center gap-2.5 transition-colors hover:border-brand-400 hover:text-brand-600';

  return (
    <div
      style={style}
      className={`w-full max-w-[540px] rounded-[22px] bg-white p-[clamp(18px,2vw,24px)] shadow-[0_24px_60px_rgba(2,132,199,.12),0_0_0_1px_#e2e8f0] animate-[moGlow_6s_ease-in-out_1.5s_infinite] ${className}`}
    >
      {mode === 'phone' ? (
        <form onSubmit={onPhoneSubmit} className='flex flex-col gap-3' noValidate>
          <label htmlFor='hero-phone' className='text-[14px] font-bold text-ink'>
            {t('hero.signup.phoneTitle')}
          </label>
          <div className='flex gap-2 flex-wrap'>
            <div dir='ltr' className='flex-[1_1_240px] min-w-0 flex gap-2'>
              <span className='shrink-0 h-[54px] px-3 rounded-[13px] border border-line-2 bg-paper flex items-center gap-1.5 text-[15px] font-bold text-ink'>
                <span aria-hidden='true'>🇸🇦</span>+966
              </span>
              <input
                id='hero-phone'
                type='tel'
                inputMode='tel'
                autoComplete='tel-national'
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t('hero.signup.phonePlaceholder')}
                className={inputCls}
              />
            </div>
            <SubmitButton ok={phoneOk}>{t('hero.signup.start')}</SubmitButton>
          </div>
          <OrDivider label={t('hero.signup.or')} />
          <button type='button' onClick={() => setMode('email')} className={switchBtn}>
            <Icon name='mail' size={20} />
            {t('hero.signup.withEmail')}
          </button>
        </form>
      ) : (
        <form onSubmit={onEmailSubmit} className='flex flex-col gap-3' noValidate>
          <label htmlFor='hero-email' className='text-[14px] font-bold text-ink'>
            {t('hero.signup.emailTitle')}
          </label>
          <div className='flex gap-2 flex-wrap'>
            <input
              id='hero-email'
              type='email'
              dir='ltr'
              autoComplete='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('hero.signup.emailPlaceholder')}
              className={`${inputCls} flex-[1_1_240px]`}
            />
            <SubmitButton ok={emailOk}>{t('hero.signup.start')}</SubmitButton>
          </div>
          <OrDivider label={t('hero.signup.or')} />
          <button type='button' onClick={() => setMode('phone')} className={switchBtn}>
            <Icon name='smartphone' size={20} />
            {t('hero.signup.withPhone')}
          </button>
        </form>
      )}
      <p className='mt-3 mb-0 text-[12.5px] text-mute'>
        {t('hero.signup.agreeStart')}{' '}
        <Link to='/terms' className='underline decoration-line-2 underline-offset-2 hover:text-brand-600'>
          {t('hero.signup.terms')}
        </Link>{' '}
        {t('hero.signup.and')}{' '}
        <Link to='/privacy' className='underline decoration-line-2 underline-offset-2 hover:text-brand-600'>
          {t('hero.signup.privacy')}
        </Link>
        .
      </p>
    </div>
  );
};

export default SignupCard;
