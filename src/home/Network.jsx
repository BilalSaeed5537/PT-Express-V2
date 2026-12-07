import React from 'react';
import { useTranslation } from 'react-i18next';
import { CITIES, cityName, cityRegion } from '../data/cities';
import { Icon, Marquee, SectionHead } from '../ui/primitives';

function CityPill({ city, lang, hubLabel }) {
  return (
    <span className='shrink-0 flex items-center gap-3.5 h-[84px] ps-4 pe-7 rounded-[22px] bg-paper shadow-[0_0_0_1px_#e2e8f0]'>
      <span
        className={`w-12 h-12 rounded-[14px] flex items-center justify-center ${city.hub ? 'bg-brand-600 text-white' : 'bg-brand-100 text-brand-600'}`}
      >
        <Icon name={city.hub ? 'warehouse' : 'location_on'} size={24} />
      </span>
      <span className='flex flex-col' dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <span className='text-[18px] font-extrabold text-ink whitespace-nowrap'>
          {cityName(city, lang)}
          {city.hub && (
            <span className='ms-2 align-middle text-[11px] font-extrabold uppercase tracking-wide text-brand-700 bg-brand-100 px-2 py-0.5 rounded-full'>
              {hubLabel}
            </span>
          )}
        </span>
        <span className='text-[13px] font-medium text-mute whitespace-nowrap'>{cityRegion(city, lang)}</span>
      </span>
    </span>
  );
}

const half = Math.ceil(CITIES.length / 2);
const ROW_A = CITIES.slice(0, half);
const ROW_B = CITIES.slice(half);

const Network = () => {
  const { t, i18n } = useTranslation('home');
  const lang = i18n.language === 'ar' ? 'ar' : 'en';

  return (
    <section id='network' className='py-[clamp(64px,8vw,110px)] bg-white overflow-hidden'>
      <SectionHead
        className='max-w-[820px] px-5'
        eyebrow={t('network.eyebrow')}
        title={t('network.title')}
        text={t('network.text')}
        titleClass='text-[clamp(32px,4.2vw,52px)]!'
      />
      <div className='mt-[34px] -mb-1.5 py-1.5 flex flex-col gap-4 mask-x-wide'>
        <Marquee
          items={ROW_A}
          duration={45}
          renderItem={(city) => <CityPill city={city} lang={lang} hubLabel={t('network.hub')} />}
        />
        <Marquee
          items={ROW_B}
          duration={52}
          reverse
          renderItem={(city) => <CityPill city={city} lang={lang} hubLabel={t('network.hub')} />}
        />
      </div>
      <div className='flex justify-center mt-6 px-5'>
        <span className='px-4 py-[9px] rounded-full bg-ink text-white text-[14px] font-bold'>{t('network.more')}</span>
      </div>
    </section>
  );
};

export default Network;
