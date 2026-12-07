import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLanguageToggle } from '../hooks/useLanguageToggle';
import { Icon, SmartLink } from '../ui/primitives';
import { FOOTER_COLUMNS } from './navConfig';

/* Social profiles: replace the "#" links with PT Express's real accounts. */
const SOCIALS = [
  {
    key: 'linkedin',
    href: '#',
    path: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 6v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z',
  },
  {
    key: 'x',
    href: '#',
    path: 'M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58l11.09 14.47Z',
  },
  {
    key: 'instagram',
    href: '#',
    path: 'M12 2.2c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.22-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16Zm0 4.86a4.94 4.94 0 1 0 0 9.88 4.94 4.94 0 0 0 0-9.88Zm0 8.15a3.21 3.21 0 1 1 0-6.42 3.21 3.21 0 0 1 0 6.42Zm5.14-9.5a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Z',
  },
  {
    key: 'whatsapp',
    href: '#',
    path: 'M12.04 2a9.9 9.9 0 0 0-8.5 14.97L2 22l5.17-1.5A9.9 9.9 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.07.9.9-2.99-.2-.31a8.22 8.22 0 1 1 6.87 3.73Zm4.5-6.15c-.25-.12-1.47-.72-1.7-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.73 6.73 0 0 1-3.35-2.93c-.25-.44.25-.4.72-1.34.08-.16.04-.3-.02-.42-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47a.9.9 0 0 0-.66.31 2.76 2.76 0 0 0-.86 2.05 4.8 4.8 0 0 0 1 2.55 10.96 10.96 0 0 0 4.2 3.7c1.56.67 2.17.73 2.95.62.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28Z',
  },
];

const SiteFooter = () => {
  const { t, i18n } = useTranslation('layout');
  const toggleLanguage = useLanguageToggle();

  return (
    <footer className='font-display bg-ink text-mist antialiased px-5 pt-[clamp(56px,7vw,80px)] pb-8'>
      <div className='max-w-[1240px] mx-auto flex flex-col gap-11'>
        <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,170px),1fr))] gap-8 min-[1000px]:grid-cols-[1.7fr_repeat(5,minmax(0,1fr))]'>
          <div className='col-span-2 min-[1000px]:col-span-1 max-[760px]:col-span-1 flex flex-col gap-4 max-w-[360px] max-[760px]:max-w-none'>
            <Link to='/' className='self-start inline-flex items-center bg-white rounded-2xl px-3.5 py-2'>
              <img src='/logo.png' alt='PT Express' loading='lazy' className='h-11 w-auto' />
            </Link>
            <span className='text-[15px] leading-[1.7]'>{t('footer.tagline')}</span>
            <div className='flex gap-2.5 mt-1' aria-label={t('footer.social')}>
              {SOCIALS.map((s) => (
                <a
                  key={s.key}
                  href={s.href}
                  aria-label={s.key}
                  className='w-10 h-10 rounded-xl bg-white/[.06] border border-white/10 flex items-center justify-center text-mist transition-colors hover:bg-brand-500/20 hover:text-white hover:border-brand-400/40'
                >
                  <svg viewBox='0 0 24 24' width='18' height='18' fill='currentColor' aria-hidden='true'>
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.key} className='flex flex-col gap-3'>
              <span className='text-[14px] font-extrabold text-white'>{t(`footer.columns.${col.key}`)}</span>
              {col.links.map((link) => (
                <SmartLink
                  key={link.key}
                  to={link.to}
                  className='text-[14.5px] text-mist transition-colors hover:text-white'
                >
                  {t(`footer.links.${link.key}`)}
                </SmartLink>
              ))}
            </div>
          ))}
        </div>

        <div className='flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10 text-[13.5px]'>
          <span>
            © {new Date().getFullYear()} PT-EXPRESS. {t('footer.rights')}
          </span>
          <button
            type='button'
            onClick={toggleLanguage}
            className='inline-flex items-center gap-2 h-10 px-3.5 rounded-xl border border-white/15 text-mist font-semibold cursor-pointer transition-colors hover:text-white hover:border-white/30'
          >
            <Icon name='public' size={18} />
            {t('footer.region')} · {i18n.language === 'ar' ? 'English' : 'العربية'}
          </button>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
