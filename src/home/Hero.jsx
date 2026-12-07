import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { usePointerVars } from '../hooks/motion';
import { Icon, Reveal } from '../ui/primitives';
import SignupCard from './SignupCard';
import QuoteBox from './QuoteBox';

/* Floating squares: position, size, how far they follow the mouse, look and float timing */
const SHAPES = [
  { pos: 'top-[12%] start-[3%]', size: 38, depth: -26, rot: 14, cls: 'rounded-[11px] border-[1.5px] border-brand-500/25', anim: '9s ease-in-out 0s infinite' },
  { pos: 'top-[70%] start-[6%]', size: 22, depth: 34, rot: -10, cls: 'rounded-[7px] bg-brand-400/25', anim: '7s ease-in-out 1s infinite' },
  { pos: 'top-[86%] start-[38%]', size: 30, depth: -18, rot: 22, cls: 'rounded-[9px] border-[1.5px] border-brand-400/30', anim: '8s ease-in-out .5s infinite' },
  { pos: 'top-[6%] start-[46%]', size: 18, depth: 40, rot: 8, cls: 'rounded-md bg-brand-500/15', anim: '6s ease-in-out 1.5s infinite' },
  { pos: 'top-[10%] end-[4%]', size: 26, depth: 30, rot: -16, cls: 'rounded-lg bg-brand-300/45', anim: '8s ease-in-out .8s infinite' },
  { pos: 'top-[78%] end-[3%]', size: 44, depth: -22, rot: 28, cls: 'rounded-[13px] border-[1.5px] border-brand-500/20', anim: '10s ease-in-out .3s infinite' },
];

/* Little parcels that trail the cursor inside the hero */
const TRAIL = [
  { size: 16, opacity: 0.22, speed: '0.6s', float: '8s' },
  { size: 24, opacity: 0.45, speed: '0.4s', float: '7s' },
  { size: 34, opacity: 1, speed: '0.22s', float: '6s' },
];

const gridLines = (alpha) =>
  `linear-gradient(rgba(14,165,233,${alpha}) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,${alpha}) 1px, transparent 1px)`;

const Hero = () => {
  const { t } = useTranslation('home');
  const sectionRef = useRef(null);
  usePointerVars(sectionRef, { cursor: true });

  const words = t('hero.titleWords').split(' ');

  return (
    <section
      id='top'
      ref={sectionRef}
      className='relative overflow-hidden px-5 pt-[calc(72px+clamp(36px,5vw,72px))] pb-[clamp(48px,6vw,88px)] bg-[linear-gradient(180deg,#ffffff_0%,#f0f9ff_100%)]'
    >
      {/* Background: grid, drifting glows, mouse spotlight */}
      <div
        aria-hidden='true'
        className='absolute inset-0 pointer-events-none animate-[moGrid_24s_linear_infinite] [mask-image:radial-gradient(ellipse_70%_70%_at_70%_30%,#000,transparent_75%)]'
        style={{ backgroundImage: gridLines(0.06), backgroundSize: '48px 48px' }}
      />
      <div
        aria-hidden='true'
        className='absolute end-[-12%] top-[-10%] w-[62%] h-[110%] pointer-events-none bg-[radial-gradient(closest-side,rgba(56,189,248,.22),rgba(56,189,248,0))] animate-[moDrift_14s_ease-in-out_infinite]'
      />
      <div
        aria-hidden='true'
        className='absolute start-[-10%] bottom-[-30%] w-[45%] h-[70%] pointer-events-none bg-[radial-gradient(closest-side,rgba(14,165,233,.14),rgba(14,165,233,0))] animate-[moDriftB_18s_ease-in-out_infinite]'
      />
      <div
        aria-hidden='true'
        className='absolute inset-0 pointer-events-none animate-[moGrid_24s_linear_infinite] [mask-image:radial-gradient(circle_240px_at_calc((var(--mx,0)_+_1)_*_50%)_calc((var(--my,0)_+_1)_*_50%),#000,transparent)]'
        style={{ backgroundImage: gridLines(0.18), backgroundSize: '48px 48px' }}
      />
      <div
        aria-hidden='true'
        className='absolute left-[calc((var(--mx,0)_+_1)_*_50%)] top-[calc((var(--my,0)_+_1)_*_50%)] w-[560px] h-[560px] -ml-[280px] -mt-[280px] rounded-full pointer-events-none bg-[radial-gradient(closest-side,rgba(56,189,248,.22),rgba(56,189,248,0))] transition-[left,top] duration-[600ms] ease-expo'
      />

      {SHAPES.map((s, i) => (
        <div
          key={i}
          aria-hidden='true'
          className={`absolute ${s.pos} pointer-events-none max-[560px]:hidden transition-transform duration-[900ms] ease-expo`}
          style={{ transform: `translate(calc(var(--mx,0) * ${s.depth}px), calc(var(--my,0) * ${s.depth}px))` }}
        >
          <div
            className={s.cls}
            style={{ width: s.size, height: s.size, rotate: `${s.rot}deg`, animation: `moFloatB ${s.anim}` }}
          />
        </div>
      ))}

      {TRAIL.map((p, i) => (
        <div
          key={i}
          aria-hidden='true'
          className='absolute left-0 top-0 pointer-events-none text-brand-500'
          style={{
            width: p.size,
            height: p.size,
            margin: `-${p.size / 2}px 0 0 -${p.size / 2}px`,
            transform: 'translate(calc(var(--cx, 0px) + 22px), calc(var(--cy, 0px) + 22px))',
            opacity: `calc(var(--cv, 0) * ${p.opacity})`,
            transition: `transform ${p.speed} cubic-bezier(.16,1,.3,1), opacity .4s`,
          }}
        >
          <span
            className='block drop-shadow-[0_6px_12px_rgba(2,132,199,.35)]'
            style={{ animation: `moFloatB ${p.float} ease-in-out infinite` }}
          >
            <Icon name='package_2' size={p.size} fill />
          </span>
        </div>
      ))}

      <div className='relative max-w-[1240px] mx-auto grid grid-cols-[repeat(auto-fit,minmax(min(100%,500px),1fr))] gap-[clamp(36px,5vw,64px)] items-center'>
        {/* Copy + sign-up */}
        <Reveal className='flex flex-col gap-[22px] items-start'>
          <h1 className='m-0 font-extrabold text-[clamp(40px,5.4vw,72px)] leading-[1.1] tracking-[-0.03em] text-ink [text-wrap:balance]'>
            {words.map((w, i) => (
              <React.Fragment key={i}>
                <span className='rv-word' style={{ '--rv-d': `${0.05 + i * 0.07}s` }}>
                  {w}
                </span>{' '}
              </React.Fragment>
            ))}
            <span className='rv-word relative' style={{ '--rv-d': `${0.05 + words.length * 0.07}s` }}>
              <span className='text-gradient-brand'>{t('hero.titleAccent')}</span>
              <svg
                aria-hidden='true'
                viewBox='0 0 300 12'
                preserveAspectRatio='none'
                className='absolute start-0 -bottom-[.14em] w-full h-[.28em] text-brand-400/60'
              >
                <path
                  d='M2 9 C 60 2, 120 2, 160 7 S 250 11, 298 4'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='4'
                  strokeLinecap='round'
                  strokeDasharray='320'
                  strokeDashoffset='320'
                  style={{ animation: 'drawLine 1.2s cubic-bezier(.16,1,.3,1) 1.1s forwards' }}
                />
              </svg>
            </span>
          </h1>
          <p
            className='rv m-0 max-w-[560px] text-[clamp(17px,1.4vw,19px)] leading-[1.7] text-body'
            style={{ '--rv-d': '.18s', '--rv-y': '24px' }}
          >
            {t('hero.description')}
          </p>
          <SignupCard className='rv' style={{ '--rv-d': '.3s', '--rv-y': '24px' }} />
          <Link
            to='/contact'
            className='rv-fade inline-flex items-center flex-wrap gap-x-2.5 gap-y-1.5 min-h-11 text-[15px] font-semibold text-body hover:text-ink'
            style={{ '--rv-d': '.45s' }}
          >
            <span>{t('hero.salesQuestion')}</span>
            <span className='inline-flex items-center gap-1.5 font-extrabold text-brand-600 border-b-[1.5px] border-brand-300 pb-px'>
              {t('hero.salesCta')}
              <Icon name='arrow_forward' size={16} flip />
            </span>
          </Link>
        </Reveal>

        {/* Instant quote */}
        <Reveal className='relative w-full max-w-[540px] justify-self-center py-7'>
          <div
            aria-hidden='true'
            className='absolute -inset-x-[10%] -inset-y-[4%] rounded-full pointer-events-none bg-[radial-gradient(closest-side,rgba(56,189,248,.28),rgba(56,189,248,0))]'
          />
          <QuoteBox className='rv-zoom' />
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;
