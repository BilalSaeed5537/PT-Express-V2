import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useParallax } from '../hooks/motion';
import { IMAGES } from '../data/images';
import { Arrow, BtnDark, CheckItem, Icon, Photo, Reveal, SectionHead, SmartLink } from '../ui/primitives';

const ROWS = [
  { image: IMAGES.truckMountain, alt: 'Truck on a highway', icon: 'local_shipping', to: '/create-shipment', reverse: false },
  { image: IMAGES.warehouseAisle, alt: 'Warehouse aisle with stocked shelves', icon: 'warehouse', to: '/contact', reverse: true },
];

const CARDS = [
  { icon: 'pin_drop', bg: '#e0f2fe', accent: '#0284c7', to: '/create-shipment' },
  { icon: 'flight', bg: '#dbeafe', accent: '#0369a1', to: '/contact' },
  { icon: 'directions_boat', bg: '#e0f2fe', accent: '#075985', to: '/contact' },
  { icon: 'apartment', bg: '#f0f9ff', accent: '#0ea5e9', to: '/contact' },
];

function ParallaxPhoto({ src, alt, icon, reverse }) {
  const ref = useRef(null);
  useParallax(ref);
  return (
    <Reveal className={reverse ? 'min-[960px]:order-1' : ''}>
      <div
        ref={ref}
        className='rv relative rounded-[30px] overflow-hidden aspect-[16/11] shadow-[0_30px_70px_rgba(15,23,42,.12)]'
        style={{ '--rv-y': '50px' }}
      >
        <Photo
          src={src}
          alt={alt}
          icon={icon}
          className='absolute inset-x-0 -top-[6%] w-full h-[112%] object-cover'
          style={{ transform: 'translateY(calc(var(--sp, 0) * -30px))' }}
        />
      </div>
    </Reveal>
  );
}

const Solutions = () => {
  const { t } = useTranslation('home');
  const rows = t('solutions.rows', { returnObjects: true });
  const cards = t('solutions.cards', { returnObjects: true });

  return (
    <section id='services' className='px-5 py-[clamp(64px,9vw,130px)] bg-white'>
      <div className='max-w-[1240px] mx-auto flex flex-col gap-[clamp(40px,6vw,72px)]'>
        <SectionHead eyebrow={t('solutions.eyebrow')} title={t('solutions.title')} text={t('solutions.text')} />

        {rows.map((row, i) => {
          const cfg = ROWS[i] || ROWS[0];
          return (
            <div key={i} className='grid grid-cols-1 min-[960px]:grid-cols-2 gap-[clamp(28px,5vw,64px)] items-center'>
              <ParallaxPhoto src={cfg.image} alt={cfg.alt} icon={cfg.icon} reverse={cfg.reverse} />
              <Reveal className='rv flex flex-col gap-4 items-start' style={{ '--rv-d': '.1s' }}>
                <span className='px-3 py-1.5 rounded-full bg-brand-50 text-brand-700 text-[13.5px] font-extrabold'>{row.badge}</span>
                <h3 className='m-0 text-[clamp(28px,3.2vw,42px)] leading-[1.18] font-extrabold tracking-[-0.03em] text-ink'>{row.title}</h3>
                <p className='m-0 text-[17px] leading-[1.75] text-body'>{row.text}</p>
                <div className='flex flex-col gap-2.5'>
                  {row.points.map((p) => (
                    <CheckItem key={p}>{p}</CheckItem>
                  ))}
                </div>
                <BtnDark to={cfg.to} className='mt-1'>
                  {row.cta}
                </BtnDark>
              </Reveal>
            </div>
          );
        })}

        <Reveal className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,270px),1fr))] gap-4'>
          {cards.map((card, i) => {
            const cfg = CARDS[i % CARDS.length];
            return (
              <SmartLink
                key={card.title}
                to={cfg.to}
                className='rv group relative flex flex-col gap-3.5 p-[26px] rounded-[26px] text-ink overflow-hidden hover:-translate-y-1.5 hover:shadow-[0_22px_44px_rgba(15,23,42,.1)]'
                style={{ background: cfg.bg, '--rv-d': `${i * 0.08}s`, '--rv-y': '36px' }}
              >
                <span
                  aria-hidden='true'
                  className='absolute end-[-30px] bottom-[-30px] w-[140px] h-[140px] rounded-[36px] border-2 opacity-[.18] rotate-[20deg] transition-transform duration-500 group-hover:rotate-[35deg]'
                  style={{ borderColor: cfg.accent }}
                />
                <span className='w-[52px] h-[52px] rounded-2xl text-white flex items-center justify-center' style={{ background: cfg.accent }}>
                  <Icon name={cfg.icon} size={26} />
                </span>
                <span className='text-[13px] font-extrabold' style={{ color: cfg.accent }}>
                  {card.label}
                </span>
                <h3 className='m-0 text-[21px] font-extrabold leading-[1.3]'>{card.title}</h3>
                <span className='text-[15px] leading-[1.65] text-body flex-1'>{card.text}</span>
                <span className='flex items-center gap-2 text-[14.5px] font-extrabold transition-[gap] group-hover:gap-3' style={{ color: cfg.accent }}>
                  {card.cta}
                  <Arrow />
                </span>
              </SmartLink>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};

export default Solutions;
