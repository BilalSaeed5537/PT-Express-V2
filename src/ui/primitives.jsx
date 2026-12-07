import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useInView } from '../hooks/motion';

/* ── Icon ─────────────────────────────────────────────────────────────────
   Material Symbols (already loaded in index.html). `flip` mirrors it in RTL. */
export function Icon({ name, size = 20, fill = false, flip = false, className = '' }) {
  return (
    <span
      aria-hidden='true'
      className={`material-symbols-outlined ms ${fill ? 'ms-fill' : ''} ${flip ? 'rtl:-scale-x-100' : ''} ${className}`}
      style={{ '--ms': `${size}px` }}
    >
      {name}
    </span>
  );
}

export const Arrow = ({ size = 18, className = '' }) => (
  <Icon name='arrow_forward' size={size} flip className={className} />
);

/* ── Reveal ───────────────────────────────────────────────────────────────
   Sets --in: 0 → 1 when it scrolls into view. Children animate with the
   .rv / .rv-word / .rv-zoom classes from styles/motion.css. */
export function Reveal({ as = 'div', className = '', style, children, threshold = 0.12, onEnter, ...rest }) {
  const Tag = as;
  const ref = useRef(null);
  const inView = useInView(ref, { threshold });

  useEffect(() => {
    if (inView && onEnter) onEnter();
  }, [inView, onEnter]);

  return (
    <Tag ref={ref} className={className} style={{ ...style, '--in': inView ? 1 : 0 }} {...rest}>
      {children}
    </Tag>
  );
}

/* ── Links: internal routes, in-page anchors (/#faq) and external URLs ── */
export function SmartLink({ to, children, onClick, ...rest }) {
  const { pathname } = useLocation();
  if (!to) return <span {...rest}>{children}</span>;
  if (/^(https?:|mailto:|tel:)/.test(to)) {
    return (
      <a href={to} target='_blank' rel='noopener noreferrer' onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }
  // Already on the homepage: scroll to the section even if the hash has not changed
  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (to.startsWith('/#') && pathname === '/') {
      const el = document.getElementById(to.slice(2));
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(window.history.state, '', to);
      }
    }
  };
  return (
    <Link to={to} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}

/* ── Section heading pieces ─────────────────────────────────────────────── */
export function Eyebrow({ children, light = false, className = '' }) {
  return (
    <span
      className={`text-[14px] font-extrabold uppercase tracking-[.07em] ${light ? 'text-brand-300' : 'text-brand-600'} ${className}`}
    >
      {children}
    </span>
  );
}

export function H2({ children, className = '', light = false, as = 'h2', style }) {
  const Tag = as;
  return (
    <Tag
      style={style}
      className={`m-0 text-[clamp(34px,4.6vw,58px)] leading-[1.12] font-extrabold tracking-[-0.03em] [text-wrap:balance] ${light ? 'text-white' : 'text-ink'} ${className}`}
    >
      {children}
    </Tag>
  );
}

/** Eyebrow + title (+ optional lead text) that slides in on scroll. */
export function SectionHead({ eyebrow, title, text, align = 'center', light = false, className = '', titleClass = '' }) {
  const center = align === 'center';
  return (
    <Reveal
      className={`rv flex flex-col gap-3 ${center ? 'items-center text-center mx-auto' : 'items-start text-start'} ${className}`}
    >
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <H2 light={light} className={`${center ? 'max-w-[860px]' : ''} ${titleClass}`}>
        {title}
      </H2>
      {text && (
        <p className={`m-0 text-[17px] leading-[1.7] ${light ? 'text-mist' : 'text-body'} ${center ? 'max-w-[680px]' : ''}`}>
          {text}
        </p>
      )}
    </Reveal>
  );
}

/* ── Buttons ──────────────────────────────────────────────────────────── */
const btnBase =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-bold transition-[background-color,color,transform,box-shadow,border-color,gap] duration-200';

export function BtnDark({ to, children, className = '', icon = true, ...rest }) {
  return (
    <SmartLink
      to={to}
      className={`${btnBase} h-[50px] px-[22px] rounded-[13px] bg-ink text-white text-[15px] hover:bg-brand-600 ${className}`}
      {...rest}
    >
      {children}
      {icon && <Arrow />}
    </SmartLink>
  );
}

export function BtnBrand({ to, children, className = '', icon = true, ...rest }) {
  return (
    <SmartLink
      to={to}
      className={`${btnBase} h-[52px] px-6 rounded-[13px] bg-brand-600 text-white text-[15.5px] hover:bg-brand-700 shadow-[0_8px_20px_-8px_rgba(2,132,199,.6)] ${className}`}
      {...rest}
    >
      {children}
      {icon && <Arrow />}
    </SmartLink>
  );
}

export function BtnOutline({ to, children, className = '', ...rest }) {
  return (
    <SmartLink
      to={to}
      className={`${btnBase} h-[50px] rounded-[13px] border border-line-2 bg-white text-ink text-[15px] hover:border-brand-400 hover:text-brand-600 ${className}`}
      {...rest}
    >
      {children}
    </SmartLink>
  );
}

export function TextLink({ to, children, className = '', light = false }) {
  return (
    <SmartLink
      to={to}
      className={`inline-flex items-center gap-2 text-[15.5px] font-extrabold transition-[gap,color] hover:gap-3 ${light ? 'text-brand-300 hover:text-white' : 'text-brand-600 hover:text-brand-700'} ${className}`}
    >
      {children}
      <Arrow />
    </SmartLink>
  );
}

/* ── Check list row ───────────────────────────────────────────────────── */
export function CheckItem({ children, className = '' }) {
  return (
    <span className={`flex items-start gap-2.5 text-[15.5px] font-semibold text-ink-2 leading-[1.5] ${className}`}>
      <span className='mt-px w-[22px] h-[22px] rounded-[7px] bg-brand-100 text-brand-600 flex items-center justify-center shrink-0'>
        <Icon name='check' size={16} />
      </span>
      {children}
    </span>
  );
}

/* ── Photo with a branded fallback if the image cannot load ───────────── */
export function Photo({ src, alt = '', className = '', style, icon = 'local_shipping' }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div
        role='img'
        aria-label={alt}
        className={`${className} bg-gradient-to-br from-brand-100 via-brand-200 to-brand-400 flex items-center justify-center`}
        style={style}
      >
        <Icon name={icon} size={72} className='text-white/80' />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading='lazy'
      decoding='async'
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
}

/* ── Marquee: renders the items twice and loops them ──────────────────── */
export function Marquee({ items, renderItem, duration = 60, reverse = false, gap = 16, className = '', trackClass = '' }) {
  const copy = (key) => (
    <div className='flex shrink-0 items-center' style={{ gap, paddingInlineEnd: gap }} aria-hidden={key === 'b'}>
      {items.map((item, i) => (
        <React.Fragment key={`${key}-${i}`}>{renderItem(item, i)}</React.Fragment>
      ))}
    </div>
  );
  return (
    <div dir='ltr' className={className}>
      <div
        className={`marquee-track ${trackClass}`}
        style={{ '--marq-dur': `${duration}s`, '--marq-dir': reverse ? 'reverse' : 'normal' }}
      >
        {copy('a')}
        {copy('b')}
      </div>
    </div>
  );
}

/* ── Count-up number (starts when `start` turns true) ─────────────────── */
export function CountUp({ to, pre = '', post = '', start, duration = 1800, className = '', postClass = '' }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return undefined;
    let raf = 0;
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.max(0, Math.min(1, (now - t0) / duration));
      const eased = 1 - Math.pow(1 - k, 3);
      setValue(Math.round(to * eased));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, to, duration]);

  // dir="auto": numbers stay left-to-right, but an Arabic unit ("5 دقائق") reads right-to-left
  return (
    <span dir='auto' className={className}>
      {pre}
      {value.toLocaleString('en-US')}
      {post && <span className={postClass}>{post}</span>}
    </span>
  );
}

/* ── Live pill ────────────────────────────────────────────────────────── */
export function LivePill({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-[5px] rounded-full bg-ok-soft text-ok text-[12px] font-extrabold whitespace-nowrap ${className}`}
    >
      <span className='w-1.5 h-1.5 rounded-full bg-current animate-[moLive_1.8s_ease-in-out_infinite]' />
      {children}
    </span>
  );
}
