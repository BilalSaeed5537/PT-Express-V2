import React from 'react';
import { useTranslation } from 'react-i18next';
import { Marquee } from '../ui/primitives';

/* Alternating type styles give the strip an editorial "press logos" feel */
const STYLES = [
  { fontFamily: 'Georgia, serif', fontWeight: 700, letterSpacing: 0 },
  { fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase' },
  { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace', fontWeight: 600 },
  { fontFamily: 'Georgia, serif', fontWeight: 400, fontStyle: 'italic' },
  { fontWeight: 800, letterSpacing: '-.02em' },
];

const Regions = () => {
  const { t } = useTranslation('home');
  const items = t('regions.items', { returnObjects: true });

  return (
    <section id='regions' className='py-11 bg-white border-y border-line-soft overflow-hidden'>
      <h2 className='m-0 text-center text-[20px] font-extrabold uppercase tracking-[.07em] text-body px-5'>{t('regions.title')}</h2>
      <Marquee
        className='mt-[22px] mask-x-wide'
        duration={70}
        gap={64}
        items={items}
        renderItem={(name, i) => (
          <span
            className='shrink-0 text-[22px] text-mute whitespace-nowrap transition-colors duration-300 hover:text-ink'
            style={STYLES[i % STYLES.length]}
          >
            {name}
          </span>
        )}
      />
    </section>
  );
};

export default Regions;
