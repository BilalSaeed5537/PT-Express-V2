import React from 'react';
import { useTranslation } from 'react-i18next';
import { IMAGES } from '../data/images';
import { Icon, Photo, Reveal, SmartLink, TextLink } from '../ui/primitives';

/* Article cards. Point `to` at the real blog posts when they exist. */
const ARTICLES = [
  { image: IMAGES.warehouseRacks, icon: 'warehouse', to: '/#resources' },
  { image: IMAGES.truckFleet, icon: 'eco', to: '/#resources' },
  { image: IMAGES.portAerial, icon: 'route', to: '/#resources' },
];

const Resources = () => {
  const { t } = useTranslation('home');
  const items = t('resources.items', { returnObjects: true });

  return (
    <section id='resources' className='px-5 py-[clamp(64px,9vw,120px)] bg-white'>
      <div className='max-w-[1240px] mx-auto flex flex-col gap-8'>
        <div className='flex items-end justify-between gap-4 flex-wrap'>
          <Reveal className='rv flex flex-col gap-3 items-start text-start'>
            <span className='text-[14px] font-extrabold uppercase tracking-[.07em] text-brand-600'>{t('resources.eyebrow')}</span>
            <h2 className='m-0 text-[clamp(34px,4.6vw,58px)] leading-[1.12] font-extrabold tracking-[-0.03em] text-ink'>
              {t('resources.title')}
            </h2>
          </Reveal>
          <TextLink to='/#resources' className='text-ink!'>
            {t('resources.all')}
          </TextLink>
        </div>

        <Reveal className='grid grid-flow-col auto-cols-[84%] md:grid-flow-row md:auto-cols-auto md:grid-cols-3 overflow-x-auto md:overflow-visible snap-x snap-mandatory gap-5 pb-1 hscroll'>
          {items.map((item, i) => {
            const cfg = ARTICLES[i % ARTICLES.length];
            return (
              <SmartLink
                key={item.title}
                to={cfg.to}
                className='rv group flex flex-col rounded-[26px] bg-white shadow-[0_0_0_1px_#e2e8f0] overflow-hidden text-ink snap-start hover:shadow-[0_24px_50px_rgba(15,23,42,.1),0_0_0_1px_#bae6fd] hover:-translate-y-1.5'
                style={{ '--rv-d': `${i * 0.08}s`, '--rv-y': '36px' }}
              >
                <span className='relative block aspect-[16/10] overflow-hidden'>
                  <Photo
                    src={cfg.image}
                    alt=''
                    icon={cfg.icon}
                    className='w-full h-full object-cover transition-transform duration-700 ease-expo group-hover:scale-105'
                  />
                  <span className='absolute top-3.5 start-3.5 px-3 py-1.5 rounded-full bg-white/95 text-[12.5px] font-extrabold text-brand-600'>
                    {item.cat}
                  </span>
                </span>
                <span className='flex flex-col gap-3 p-[22px] flex-1'>
                  <span className='text-[13px] font-semibold text-mute'>{item.min}</span>
                  <h3 className='m-0 text-[20px] font-extrabold leading-[1.35] flex-1'>{item.title}</h3>
                  <span className='flex items-center gap-2 text-[14.5px] font-extrabold text-brand-600 transition-[gap] group-hover:gap-3'>
                    {t('resources.read')}
                    <Icon name='arrow_forward' size={18} flip />
                  </span>
                  <span className='flex items-center gap-2.5 pt-3.5 border-t border-line-soft'>
                    <span className='w-[34px] h-[34px] rounded-[10px] bg-white shadow-[0_0_0_1px_#e2e8f0] flex items-center justify-center overflow-hidden'>
                      <img src='/logo.png' alt='' className='w-[80%] h-[80%] object-contain' />
                    </span>
                    <span className='flex flex-col flex-1'>
                      <span className='text-[13.5px] font-bold'>{t('resources.team')}</span>
                      <span className='text-[12.5px] text-mute'>{t('resources.teamRole')}</span>
                    </span>
                    <span className='text-[12.5px] text-mute whitespace-nowrap'>{item.date}</span>
                  </span>
                </span>
              </SmartLink>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
};

export default Resources;
