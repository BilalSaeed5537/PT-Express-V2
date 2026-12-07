import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { logout, selectCurrentUser, selectIsLoggedIn } from '../store/authSlice';
import { useLogoutUserMutation } from '../services/api';
import { showSuccess } from '../utils/toast';
import FullScreenLoader from '../components/FullScreenLoader';
import { useScrollProgress } from '../hooks/motion';
import { useLanguageToggle } from '../hooks/useLanguageToggle';
import { Icon, SmartLink } from '../ui/primitives';
import { MEGA_MENUS } from './navConfig';

const navBtn =
  'h-11 px-3 rounded-[10px] text-[14.5px] font-semibold whitespace-nowrap flex items-center gap-1.5 transition-colors duration-200';

const SiteHeader = () => {
  const { t } = useTranslation('layout');
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const user = useSelector(selectCurrentUser);
  const [logoutUser] = useLogoutUserMutation();
  const toggleLanguage = useLanguageToggle();

  const headerRef = useRef(null);
  const scrolled = useScrollProgress(headerRef);
  const [openIdx, setOpenIdx] = useState(-1);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accIdx, setAccIdx] = useState(-1);
  const [loggingOut, setLoggingOut] = useState(false);

  const solid = scrolled || mobileOpen || pathname !== '/';

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenIdx(-1);
        setMobileOpen(false);
      }
    };
    const onDocClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setOpenIdx(-1);
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) setMobileOpen(false);
      else setOpenIdx(-1);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onDocClick);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onDocClick);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const closeAll = () => {
    setOpenIdx(-1);
    setMobileOpen(false);
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logoutUser().unwrap();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      dispatch(logout());
      showSuccess(t('logoutSuccess'));
      closeAll();
      setTimeout(() => setLoggingOut(false), 500);
    }
  };

  return (
    <>
      {loggingOut && <FullScreenLoader />}
      <header
        ref={headerRef}
        onMouseLeave={() => setOpenIdx(-1)}
        className={`font-display fixed top-0 inset-x-0 z-[1000] text-ink-2 antialiased backdrop-blur-[14px] transition-[background-color,box-shadow] duration-300 ${
          solid
            ? 'bg-white/95 shadow-[0_1px_0_#e2e8f0,0_10px_30px_rgba(15,23,42,.06)]'
            : 'bg-white/0 shadow-none'
        }`}
      >
        <div className='max-w-[1360px] mx-auto px-5 max-[560px]:px-3.5 h-[72px] flex items-center gap-5 max-[560px]:gap-2.5'>
          {/* Logo */}
          <Link to='/' onClick={closeAll} aria-label={t('brand')} className='flex items-center shrink-0'>
            <img src='/logo.png' alt='PT Express' className='h-[46px] max-[400px]:h-[38px] w-auto object-contain' />
          </Link>

          {/* Desktop nav */}
          <nav aria-label={t('mainNav')} className='hidden xl:flex gap-0.5 flex-1 min-w-0'>
            {MEGA_MENUS.map((menu, i) => {
              const open = openIdx === i;
              return (
                <button
                  key={menu.key}
                  type='button'
                  aria-expanded={open}
                  aria-controls={`mega-${menu.key}`}
                  onMouseEnter={() => setOpenIdx(i)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenIdx(open ? -1 : i);
                  }}
                  className={`${navBtn} cursor-pointer ${open ? 'bg-brand-50 text-brand-600' : 'text-ink-2 hover:text-ink'}`}
                >
                  {t(`nav.${menu.key}`)}
                  <Icon
                    name='expand_more'
                    size={18}
                    className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                  />
                </button>
              );
            })}
          </nav>
          <div className='flex-1 xl:hidden' />

          {/* Actions */}
          <div className='flex items-center gap-2 max-[560px]:gap-1.5 shrink-0'>
            <Link
              to='/tracking'
              onMouseEnter={() => setOpenIdx(-1)}
              className={`${navBtn} hidden xl:flex text-ink-2 hover:bg-brand-50`}
            >
              <Icon name='package_2' size={19} />
              {t('track')}
            </Link>

            {isLoggedIn ? (
              <>
                <Link
                  to='/profile'
                  title={t('account')}
                  onMouseEnter={() => setOpenIdx(-1)}
                  className='hidden sm:flex items-center gap-2 h-11 ps-1.5 pe-3 rounded-[10px] text-[14.5px] font-semibold hover:bg-brand-50'
                >
                  <span className='w-8 h-8 rounded-full bg-gradient-to-tr from-brand-600 to-brand-400 p-0.5'>
                    <span className='w-full h-full rounded-full bg-white flex items-center justify-center text-brand-600 font-black text-xs'>
                      {user?.name?.charAt(0) || user?.firstName?.charAt(0) || 'U'}
                    </span>
                  </span>
                  <span className='hidden xl:inline'>{t('account')}</span>
                </Link>
                <button
                  type='button'
                  onClick={handleLogout}
                  title={t('logout')}
                  className='hidden sm:flex w-11 h-11 rounded-[10px] items-center justify-center text-mute hover:text-red-600 hover:bg-red-50 cursor-pointer'
                >
                  <Icon name='logout' size={22} flip />
                </button>
              </>
            ) : (
              <Link
                to='/login'
                onMouseEnter={() => setOpenIdx(-1)}
                className={`${navBtn} hidden xl:flex text-ink-2 hover:bg-brand-50`}
              >
                {t('login')}
              </Link>
            )}

            <button
              type='button'
              onClick={toggleLanguage}
              aria-label={t('switchLangLabel')}
              onMouseEnter={() => setOpenIdx(-1)}
              className='h-11 max-[400px]:h-10 px-3 max-[560px]:px-2.5 rounded-[10px] border border-line-2 bg-white text-ink-2 text-[13.5px] font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors hover:border-brand-300 hover:text-brand-600'
            >
              <Icon name='language' size={18} className='max-[400px]:hidden' />
              {t('switchLang')}
            </button>

            <Link
              to={isLoggedIn ? '/create-shipment' : '/create-account'}
              onMouseEnter={() => setOpenIdx(-1)}
              className='inline-flex items-center h-11 max-[400px]:h-10 px-[18px] max-[560px]:px-3 rounded-[11px] bg-brand-600 text-white font-bold text-[14.5px] max-[560px]:text-[13.5px] whitespace-nowrap transition-[background-color,transform] duration-200 hover:bg-brand-700 hover:-translate-y-px'
            >
              {isLoggedIn ? t('toolLinks.createShipment') : t('signup')}
            </Link>

            <button
              type='button'
              aria-label={t('menu')}
              aria-expanded={mobileOpen}
              aria-controls='mobile-menu'
              onClick={() => setMobileOpen((v) => !v)}
              className='xl:hidden flex w-11 h-11 max-[400px]:w-10 max-[400px]:h-10 rounded-[11px] border border-line-2 bg-white text-ink items-center justify-center cursor-pointer'
            >
              <Icon name={mobileOpen ? 'close' : 'menu'} size={22} />
            </button>
          </div>
        </div>

        {/* Desktop mega panels */}
        <div className='relative max-w-[1360px] mx-auto h-0 hidden xl:block'>
          {MEGA_MENUS.map((menu, i) => {
            const open = openIdx === i;
            return (
              <div
                key={menu.key}
                id={`mega-${menu.key}`}
                style={{
                  width: `min(${menu.width}px, calc(100vw - 40px))`,
                  gridTemplateColumns: `repeat(${menu.groups.length}, minmax(0,1fr)) 240px`,
                  transitionProperty: 'opacity, transform, visibility',
                  transitionDuration: '.25s, .4s, 0s',
                  transitionDelay: open ? '0s, 0s, 0s' : '0s, 0s, .4s',
                }}
                className={`absolute top-1 left-1/2 bg-white rounded-[22px] shadow-[0_30px_80px_rgba(15,23,42,.16),0_0_0_1px_#e2e8f0] p-[22px] grid gap-5 ease-expo ${
                  open
                    ? 'opacity-100 visible pointer-events-auto [transform:translateX(-50%)_translateY(0)]'
                    : 'opacity-0 invisible pointer-events-none [transform:translateX(-50%)_translateY(-8px)]'
                }`}
              >
                {menu.groups.map((group) => (
                  <div key={group.key} className='flex flex-col gap-1'>
                    <span className='uppercase tracking-[.07em] text-[12px] font-extrabold text-mute px-2.5 pb-1.5'>
                      {t(`groups.${group.key}`)}
                    </span>
                    {group.items.map((item) => (
                      <SmartLink
                        key={item.key}
                        to={item.to}
                        onClick={closeAll}
                        className='flex items-center gap-3 p-2.5 rounded-[14px] text-ink transition-colors hover:bg-brand-50'
                      >
                        <span className='shrink-0 w-[42px] h-[42px] rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center'>
                          <Icon name={item.icon} size={22} />
                        </span>
                        <span className='flex flex-col gap-0.5 min-w-0'>
                          <span className='text-[15px] font-bold'>{t(`items.${item.key}.title`)}</span>
                          <span className='text-[13px] text-mute'>{t(`items.${item.key}.desc`)}</span>
                        </span>
                      </SmartLink>
                    ))}
                  </div>
                ))}
                <div className='flex flex-col gap-1.5 p-[18px] rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 self-start'>
                  <span className='uppercase tracking-[.07em] text-[12px] font-extrabold text-brand-600 mb-1.5'>
                    {t('tools')}
                  </span>
                  {menu.tools.map((tool) => (
                    <SmartLink
                      key={tool.key}
                      to={tool.to}
                      onClick={closeAll}
                      className='flex items-center justify-between gap-2 py-2 text-[14.5px] font-semibold text-ink hover:text-brand-600'
                    >
                      {t(`toolLinks.${tool.key}`)}
                      <Icon name='arrow_forward' size={16} flip />
                    </SmartLink>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile menu */}
        <div
          id='mobile-menu'
          className={`xl:hidden grid transition-[grid-template-rows,border-color] duration-[450ms] ease-expo border-t ${
            mobileOpen ? 'grid-rows-[1fr] border-line' : 'grid-rows-[0fr] border-transparent'
          }`}
        >
          <div className='overflow-hidden min-h-0'>
            <div className='max-h-[calc(100dvh-72px)] overflow-y-auto px-5 pt-2 pb-6'>
              {MEGA_MENUS.map((menu, i) => {
                const open = accIdx === i;
                return (
                  <div key={menu.key} className='border-b border-line-soft'>
                    <button
                      type='button'
                      aria-expanded={open}
                      onClick={() => setAccIdx(open ? -1 : i)}
                      className='w-full h-[54px] flex items-center justify-between text-[16px] font-bold text-ink cursor-pointer'
                    >
                      {t(`nav.${menu.key}`)}
                      <Icon name='expand_more' size={20} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                    </button>
                    <div
                      className={`grid transition-[grid-template-rows] duration-[400ms] ease-expo ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                    >
                      <div className='overflow-hidden min-h-0'>
                        <div className='flex flex-col gap-0.5 pb-3'>
                          {menu.groups.flatMap((g) => g.items).map((item) => (
                            <SmartLink
                              key={item.key}
                              to={item.to}
                              onClick={closeAll}
                              className='flex items-center gap-3 min-h-12 text-ink-2 text-[15px] font-semibold'
                            >
                              <span className='shrink-0 w-[34px] h-[34px] rounded-[10px] bg-brand-100 text-brand-600 flex items-center justify-center'>
                                <Icon name={item.icon} size={19} />
                              </span>
                              {t(`items.${item.key}.title`)}
                            </SmartLink>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className='grid grid-cols-2 gap-2.5 mt-3.5'>
                <Link
                  to='/tracking'
                  onClick={closeAll}
                  className='h-12 rounded-xl border border-line-2 flex items-center justify-center gap-2 font-bold text-ink'
                >
                  <Icon name='package_2' size={19} />
                  {t('track')}
                </Link>
                {isLoggedIn ? (
                  <button
                    type='button'
                    onClick={handleLogout}
                    className='h-12 rounded-xl border border-red-200 text-red-600 flex items-center justify-center gap-2 font-bold cursor-pointer'
                  >
                    <Icon name='logout' size={19} flip />
                    {t('logout')}
                  </button>
                ) : (
                  <Link
                    to='/login'
                    onClick={closeAll}
                    className='h-12 rounded-xl border border-line-2 flex items-center justify-center font-bold text-ink'
                  >
                    {t('login')}
                  </Link>
                )}
              </div>
              {isLoggedIn && (
                <Link
                  to='/profile'
                  onClick={closeAll}
                  className='mt-2.5 h-12 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center gap-2 font-bold'
                >
                  <Icon name='person' size={19} />
                  {t('account')}
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Scroll progress */}
        <span
          aria-hidden='true'
          className='absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-brand-600 to-brand-400 origin-left rtl:origin-right pointer-events-none [transform:scaleX(var(--pg,0))]'
        />
      </header>
    </>
  );
};

export default SiteHeader;
