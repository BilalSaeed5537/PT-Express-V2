import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { usePointerVars } from '../hooks/motion';
import { Arrow, Icon, Reveal, SmartLink } from '../ui/primitives';

/* Floating tech chips around the code window: position, mouse depth, float timing */
const CHIPS = [
  { label: 'Node.js', top: '-8%', left: '6%', depth: 6, anim: '4s ease-in-out 0s infinite' },
  { label: 'PHP', top: '-10%', left: '58%', depth: 14, anim: '5s ease-in-out .4s infinite' },
  { label: 'Python', top: '18%', left: '92%', depth: 22, anim: '6s ease-in-out .8s infinite' },
  { label: 'React', top: '46%', left: '-6%', depth: 6, anim: '7s ease-in-out 1.2s infinite' },
  { label: 'Laravel', top: '62%', left: '94%', depth: 14, anim: '4s ease-in-out 1.6s infinite' },
  { label: '.NET', top: '94%', left: '10%', depth: 22, anim: '5s ease-in-out 2s infinite' },
  { label: 'Java', top: '100%', left: '48%', depth: 6, anim: '6s ease-in-out 2.4s infinite' },
];

const CARD_ICONS = ['menu_book', 'webhook', 'integration_instructions'];

const Developers = () => {
  const { t } = useTranslation('home');
  const cards = t('developers.cards', { returnObjects: true });
  const ref = useRef(null);
  usePointerVars(ref);

  return (
    <section id='developers' ref={ref} className='relative px-5 py-[clamp(64px,9vw,130px)] bg-ink text-white overflow-hidden'>
      <div
        aria-hidden='true'
        className='absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(56,189,248,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,.07)_1px,transparent_1px)] bg-[length:56px_56px] [mask-image:radial-gradient(ellipse_70%_70%_at_70%_40%,#000,transparent_80%)]'
      />
      <div
        aria-hidden='true'
        className='absolute end-[-10%] top-[-20%] w-[60%] h-[120%] pointer-events-none bg-[radial-gradient(closest-side,rgba(14,165,233,.45),rgba(14,165,233,0))]'
      />

      <div className='relative max-w-[1240px] mx-auto flex flex-col gap-[clamp(36px,5vw,56px)]'>
        <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-[clamp(32px,5vw,64px)] items-center'>
          <Reveal className='rv flex flex-col gap-[18px] items-start'>
            <span className='text-[14px] font-extrabold uppercase tracking-[.07em] text-brand-300'>{t('developers.eyebrow')}</span>
            <h2 className='m-0 text-[clamp(36px,5vw,64px)] leading-[1.08] font-extrabold tracking-[-0.03em]'>{t('developers.title')}</h2>
            <p className='m-0 text-[18px] leading-[1.7] text-mist max-w-[480px]'>{t('developers.text')}</p>
            <SmartLink
              to='/contact'
              className='inline-flex items-center gap-2.5 h-[54px] px-[26px] rounded-[14px] bg-white text-ink font-extrabold text-[16px] whitespace-nowrap mt-1.5 transition-[gap,color] hover:text-brand-600 hover:gap-3.5'
            >
              {t('developers.cta')}
              <Arrow />
            </SmartLink>
          </Reveal>

          <Reveal className='rv relative' style={{ '--rv-y': '40px', '--rv-d': '.1s' }}>
            <div
              dir='ltr'
              className='relative rounded-[20px] bg-night border border-white/10 shadow-[0_40px_90px_rgba(0,0,0,.4)] overflow-hidden transition-transform duration-500 ease-expo'
              style={{ transform: 'translate(calc(var(--mx, 0) * -8px), calc(var(--my, 0) * -6px))' }}
            >
              <div className='h-10 flex items-center gap-2 px-3.5 border-b border-white/[.08]'>
                <span className='w-2.5 h-2.5 rounded-full bg-[#334155]' />
                <span className='w-2.5 h-2.5 rounded-full bg-[#334155]' />
                <span className='w-2.5 h-2.5 rounded-full bg-[#334155]' />
                <span className='ml-2.5 font-mono text-[12px] text-mute'>{t('developers.file')}</span>
              </div>
              <pre className='m-0 px-[22px] py-5 font-mono text-[clamp(12px,1.2vw,14px)] leading-[1.8] text-mist whitespace-pre overflow-x-auto'>
                <span className='text-brand-400'>POST</span> <span className='text-white'>/api/v1/customers/quote</span>
                {'\n{\n  '}
                <span className='text-[#86efac]'>"weight"</span>: <span className='text-brand-300'>12.5</span>
                {',\n  '}
                <span className='text-[#86efac]'>"unitType"</span>: <span className='text-[#fcd34d]'>"custom-box"</span>
                {',\n  '}
                <span className='text-[#86efac]'>"destination"</span>: <span className='text-[#fcd34d]'>"Jeddah"</span>
                {'\n}\n\n'}
                <span className='text-[#86efac]'>← 200 OK</span>
                {'\n'}
                <span className='text-mute'>totalPrice, breakdown.baseCost, breakdown.additionalCost</span>
                <span className='inline-block w-2 h-4 bg-brand-300 align-middle ml-1 animate-[moBlink_1s_steps(1)_infinite]' />
              </pre>
            </div>
            {CHIPS.map((c) => (
              <span
                key={c.label}
                aria-hidden='true'
                className='absolute pointer-events-none max-[560px]:hidden transition-transform duration-[600ms] ease-expo'
                style={{
                  top: c.top,
                  left: c.left,
                  transform: `translate(calc(var(--mx, 0) * ${c.depth}px), calc(var(--my, 0) * ${c.depth}px))`,
                }}
              >
                <span
                  dir='ltr'
                  className='block px-3 py-[7px] rounded-full bg-white/[.08] border border-white/[.14] backdrop-blur-[8px] font-mono text-[12.5px] font-semibold text-brand-100 whitespace-nowrap'
                  style={{ animation: `moFloat ${c.anim}` }}
                >
                  {c.label}
                </span>
              </span>
            ))}
          </Reveal>
        </div>

        <Reveal className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4'>
          {cards.map((card, i) => (
            <SmartLink
              key={card.title}
              to='/contact'
              className='rv group flex flex-col gap-3.5 p-[26px] rounded-3xl bg-white/[.04] border border-white/10 text-white hover:bg-brand-400/10 hover:border-brand-300/40 hover:-translate-y-1.5'
              style={{ '--rv-d': `${i * 0.08}s` }}
            >
              <span className='w-12 h-12 rounded-[14px] bg-brand-400/20 text-brand-300 flex items-center justify-center'>
                <Icon name={CARD_ICONS[i % CARD_ICONS.length]} size={24} />
              </span>
              <h3 className='m-0 text-[20px] font-extrabold'>{card.title}</h3>
              <span className='text-[15px] leading-[1.65] text-mist flex-1'>{card.text}</span>
              <Icon name='arrow_outward' size={20} flip className='text-brand-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
            </SmartLink>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default Developers;
