import React from 'react';
import { useTranslation } from 'react-i18next';
import { Icon, Marquee, Reveal } from '../ui/primitives';

/* One icon per industry in home.trust.items (same order) */
const ICONS = [
  'shopping_cart',
  'storefront',
  'local_hospital',
  'devices',
  'directions_car',
  'restaurant',
  'apparel',
  'construction',
  'medication',
  'factory',
  'chair',
  'spa',
];

const TrustStrip = () => {
  const { t } = useTranslation('home');
  const items = t('trust.items', { returnObjects: true });

  return (
    <section className='py-[clamp(48px,6vw,72px)] bg-white border-b border-line-soft'>
      <Reveal className='rv text-center text-[clamp(16px,1.5vw,19px)] font-bold text-ink-2 px-5' style={{ '--rv-y': '20px' }}>
        {t('trust.title')}
      </Reveal>
      <Marquee
        className='mt-[30px] overflow-hidden mask-x'
        duration={60}
        gap={56}
        items={items}
        renderItem={(label, i) => (
          <span className='group shrink-0 flex items-center gap-3 h-[52px] grayscale opacity-60 transition-[filter,opacity] duration-300 hover:grayscale-0 hover:opacity-100'>
            <span className='w-11 h-11 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center'>
              <Icon name={ICONS[i % ICONS.length]} size={24} />
            </span>
            <span className='text-[19px] font-extrabold text-ink whitespace-nowrap tracking-[-0.01em]'>{label}</span>
          </span>
        )}
      />
    </section>
  );
};

export default TrustStrip;
