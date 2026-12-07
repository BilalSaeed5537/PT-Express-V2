import React from 'react';
import { useTranslation } from 'react-i18next';
import { Icon, Marquee, SectionHead } from '../ui/primitives';

const ROW1_ICONS = ['language', 'smartphone', 'api', 'webhook', 'table_view', 'shopping_cart'];
const ROW2_ICONS = ['account_tree', 'calculate', 'warehouse', 'point_of_sale', 'groups', 'mail', 'sms'];

function Chip({ label, icon }) {
  return (
    <span className='shrink-0 flex items-center gap-3 h-[76px] ps-3.5 pe-[22px] rounded-[20px] bg-paper shadow-[0_0_0_1px_#e2e8f0] transition-[box-shadow,transform] duration-300 hover:shadow-[0_14px_30px_rgba(2,132,199,.12),0_0_0_1px_#7dd3fc] hover:-translate-y-[3px]'>
      <span className='w-12 h-12 rounded-[13px] bg-white shadow-[0_0_0_1px_#e2e8f0] text-brand-600 flex items-center justify-center'>
        <Icon name={icon} size={24} />
      </span>
      <span className='text-[16px] font-bold text-ink whitespace-nowrap'>{label}</span>
    </span>
  );
}

const Ecosystem = () => {
  const { t } = useTranslation('home');
  const row1 = t('ecosystem.row1', { returnObjects: true });
  const row2 = t('ecosystem.row2', { returnObjects: true });

  return (
    <section id='ecosystem' className='py-[clamp(64px,9vw,120px)] bg-white overflow-hidden'>
      <SectionHead className='max-w-[860px] px-5' eyebrow={t('ecosystem.eyebrow')} title={t('ecosystem.title')} text={t('ecosystem.text')} />
      <div className='mt-6 -mb-11 pt-5 pb-11 flex flex-col gap-[18px] mask-x-wide'>
        <Marquee items={row1} duration={55} renderItem={(label, i) => <Chip label={label} icon={ROW1_ICONS[i % ROW1_ICONS.length]} />} />
        <Marquee
          items={row2}
          duration={65}
          reverse
          renderItem={(label, i) => <Chip label={label} icon={ROW2_ICONS[i % ROW2_ICONS.length]} />}
        />
      </div>
    </section>
  );
};

export default Ecosystem;
