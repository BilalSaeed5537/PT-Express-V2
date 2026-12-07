import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetQuoteMutation } from '../services/api';
import { CITIES, cityLabel, cityName, cityRegion } from '../data/cities';
import { Icon, LivePill } from '../ui/primitives';

const PACKAGES = ['custom-box', 'palette-standard', 'palette-euro'];
const MIN_LOADING_MS = 700;
const fieldCls =
  'w-full h-[46px] rounded-[10px] border border-line-2 bg-white text-[15px] font-semibold text-ink min-w-0 outline-none transition-[border-color,box-shadow] focus:border-brand-400! focus:shadow-[0_0_0_3px_#e0f2fe]';

/* ── City search box (combobox) ─────────────────────────────────────────── */
function CityField({ id, label, value, onPick, align = 'start' }) {
  const { t, i18n } = useTranslation('home');
  const lang = i18n.language === 'ar' ? 'ar' : 'en';
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(null);
  const [hi, setHi] = useState(0);

  const typed = query !== null;
  const q = (query || '').trim().toLowerCase();
  const items = useMemo(() => {
    if (q.length < 2) return CITIES.filter((c) => c.popular);
    return CITIES.filter((c) =>
      [c.en, c.ar, c.regionEn, c.regionAr].some((s) => s.toLowerCase().includes(q)),
    );
  }, [q]);
  const message = q.length > 0 && q.length < 2 ? t('quote.cityHint') : q.length >= 2 && !items.length ? t('quote.cityNone') : '';

  const close = () => {
    setOpen(false);
    setQuery(null);
  };
  const pick = (city) => {
    close();
    if (city.id !== value.id) onPick(city);
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) setOpen(true);
      else setHi((h) => Math.min(h + 1, Math.max(0, items.length - 1)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHi((h) => Math.max(h - 1, 0));
    } else if (e.key === 'Enter') {
      if (open && items[hi]) {
        e.preventDefault();
        pick(items[hi]);
      }
    } else if (e.key === 'Escape') {
      close();
    }
  };

  return (
    <div className='relative flex flex-col gap-1.5 min-w-0'>
      <label htmlFor={id} className='text-[13px] font-bold text-body'>
        {label}
      </label>
      <div className='relative min-w-0'>
        <input
          id={id}
          type='text'
          role='combobox'
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-autocomplete='list'
          autoComplete='off'
          spellCheck='false'
          value={typed ? query : cityLabel(value, lang)}
          placeholder={t('quote.cityPlaceholder')}
          onFocus={(e) => {
            e.target.select();
            setHi(0);
            setOpen(true);
          }}
          onClick={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setHi(0);
            setOpen(true);
          }}
          onBlur={close}
          onKeyDown={onKeyDown}
          className={`${fieldCls} ps-2.5 pe-8 text-ellipsis`}
        />
        <Icon
          name='expand_more'
          size={18}
          className='absolute end-2.5 top-1/2 -translate-y-1/2 text-mute pointer-events-none'
        />
        {open && (
          <div
            id={`${id}-list`}
            role='listbox'
            onMouseDown={(e) => e.preventDefault()}
            className={`absolute z-40 top-[calc(100%+6px)] ${align === 'end' ? 'end-0' : 'start-0'} w-[max(100%,260px)] max-w-[calc(100vw-48px)] max-h-[264px] overflow-y-auto bg-white rounded-xl shadow-[0_18px_40px_rgba(15,23,42,.16),0_0_0_1px_#e2e8f0] p-1.5 flex flex-col gap-0.5 hscroll`}
          >
            {message && <span className='px-3 py-2.5 text-[13px] font-semibold text-mute'>{message}</span>}
            {items.map((c, i) => (
              <button
                key={c.id}
                type='button'
                role='option'
                aria-selected={c.id === value.id}
                onMouseEnter={() => setHi(i)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  pick(c);
                }}
                className={`flex items-center justify-between gap-3 w-full text-start rounded-[9px] px-3 py-2.5 text-[14.5px] font-semibold text-ink cursor-pointer ${i === hi ? 'bg-brand-50' : 'bg-white'}`}
              >
                <span className='truncate'>{cityName(c, lang)}</span>
                <span className='shrink-0 text-[12.5px] font-medium text-mute'>{cityRegion(c, lang)}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── One price row ──────────────────────────────────────────────────────── */
function RateRow({ index, highlight, logo, icon, title, sub, price, badge, unit }) {
  return (
    <div
      style={{ animationDelay: `${Math.min(index, 8) * 0.08}s` }}
      className={`shrink-0 grid grid-cols-[64px_minmax(0,1fr)_auto] gap-3 items-center px-3 py-2.5 rounded-[14px] min-h-[62px] animate-[stepIn_.6s_cubic-bezier(.16,1,.3,1)_both] ${
        highlight ? 'bg-brand-50 shadow-[0_0_0_1px_#7dd3fc]' : 'bg-white shadow-[0_0_0_1px_#e2e8f0]'
      }`}
    >
      {logo ? (
        <img src='/logo.png' alt='' className='w-16 h-7 object-contain' />
      ) : (
        <span className='w-16 h-7 rounded-md bg-brand-100 text-brand-600 flex items-center justify-center'>
          <Icon name={icon} size={18} />
        </span>
      )}
      <span className='flex flex-col gap-0.5 min-w-0'>
        <span className='flex items-center gap-1.5 flex-wrap text-[15px] font-bold text-ink'>
          {title}
          {badge && (
            <span className='text-[11.5px] font-bold text-white bg-brand-600 px-2 py-0.5 rounded-full'>{badge}</span>
          )}
        </span>
        <span className='text-[13px] text-mute truncate'>{sub}</span>
      </span>
      <span dir='ltr' className='font-extrabold text-[18px] text-ink tabular-nums whitespace-nowrap'>
        {price}
        {unit && <span className='text-[12px] font-semibold text-mute ms-1'>{unit}</span>}
      </span>
    </div>
  );
}

function StateCard({ tone, icon, text, children }) {
  const bg = { warn: 'bg-warn-soft', bad: 'bg-bad-soft', info: 'bg-brand-50' }[tone];
  return (
    <div className={`flex-1 flex flex-col items-center justify-center gap-3.5 px-4 py-5 rounded-2xl text-center ${bg}`}>
      <span className='w-[52px] h-[52px] rounded-full bg-white flex items-center justify-center shadow-[0_6px_16px_-8px_rgba(15,23,42,.35)]'>
        <Icon name={icon} size={24} className='text-ink' />
      </span>
      <span className='text-[14.5px] font-bold text-ink max-w-[320px]'>{text}</span>
      {children}
    </div>
  );
}

/* ── Quote box ──────────────────────────────────────────────────────────── */
const QuoteBox = ({ className = '', style }) => {
  const { t, i18n } = useTranslation('home');
  const lang = i18n.language === 'ar' ? 'ar' : 'en';
  const [getQuote] = useGetQuoteMutation();

  const [from, setFrom] = useState(CITIES[0]);
  const [to, setTo] = useState(CITIES[1]);
  const [weight, setWeight] = useState('1.0');
  const [pkg, setPkg] = useState(PACKAGES[0]);
  const [status, setStatus] = useState('compare'); // compare | loading | done | error | limit | none
  const [result, setResult] = useState(null);
  const seq = useRef(0);

  const weightNum = Math.max(0.5, Math.min(5000, parseFloat(weight) || 0.5));

  const reset = () => {
    seq.current += 1;
    setStatus('compare');
    setResult(null);
  };

  const compare = async () => {
    const id = ++seq.current;
    setStatus('loading');
    const wait = new Promise((r) => setTimeout(r, MIN_LOADING_MS));
    try {
      const [res] = await Promise.all([
        getQuote({ weight: weightNum, unitType: pkg, destination: to.en }).unwrap(),
        wait,
      ]);
      if (id !== seq.current) return;
      const data = res?.data || res;
      const total = parseFloat(data?.totalPrice);
      if (!Number.isFinite(total)) {
        setStatus('none');
        return;
      }
      setResult({
        total,
        base: parseFloat(data?.breakdown?.baseCost || 0),
        additional: parseFloat(data?.breakdown?.additionalCost || 0),
      });
      setStatus('done');
    } catch (err) {
      await wait;
      if (id !== seq.current) return;
      setStatus(err?.status === 429 ? 'limit' : 'error');
    }
  };

  const stepWeight = (dir) => {
    const step = weightNum < 10 ? 0.5 : weightNum < 100 ? 1 : 10;
    const next = Math.max(0.5, Math.min(5000, weightNum + dir * step));
    setWeight(next.toFixed(1));
    reset();
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
    reset();
  };

  const head =
    status === 'loading'
      ? t('quote.calculating')
      : status === 'done'
        ? t('quote.resultHead')
        : status === 'compare'
          ? t('quote.prompt')
          : '';

  return (
    <div
      style={style}
      className={`relative rounded-[26px] bg-white shadow-[0_40px_90px_rgba(2,132,199,.18),0_0_0_1px_#e2e8f0] ${className}`}
    >
      {/* Head */}
      <div className='flex items-center justify-between gap-3 px-[22px] py-[18px] border-b border-line rounded-t-[26px] bg-gradient-to-b from-brand-50 to-white'>
        <span className='flex items-center gap-2.5'>
          <span className='w-9 h-9 rounded-[11px] bg-brand-600 text-white flex items-center justify-center'>
            <Icon name='request_quote' size={20} />
          </span>
          <span className='flex flex-col'>
            <span className='text-[16px] font-extrabold text-ink'>{t('quote.title')}</span>
            <span className='text-[12.5px] text-mute'>{t('quote.subtitle')}</span>
          </span>
        </span>
        <LivePill>{t('quote.live')}</LivePill>
      </div>

      <div className='px-[22px] pt-5 pb-[22px] flex flex-col gap-3.5'>
        {/* From / swap / To */}
        <div className='grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-2 items-end'>
          <CityField
            id='quote-from'
            label={t('quote.from')}
            value={from}
            onPick={(c) => {
              setFrom(c);
              reset();
            }}
          />
          <button
            type='button'
            onClick={swap}
            aria-label={t('quote.swap')}
            className='w-11 h-[46px] rounded-[10px] border border-line-2 bg-brand-50 text-brand-600 cursor-pointer flex items-center justify-center transition-transform duration-[400ms] ease-spring hover:rotate-180'
          >
            <Icon name='swap_horiz' size={20} />
          </button>
          <CityField
            id='quote-to'
            label={t('quote.to')}
            value={to}
            align='end'
            onPick={(c) => {
              setTo(c);
              reset();
            }}
          />
        </div>

        {/* Weight + package */}
        <div className='grid grid-cols-2 max-[480px]:grid-cols-1 gap-2 items-end'>
          <div className='flex flex-col gap-1.5'>
            <label htmlFor='quote-weight' className='text-[13px] font-bold text-body'>
              {t('quote.weight')}
            </label>
            <span className='flex items-center h-[46px] rounded-[10px] border border-line-2 bg-white overflow-hidden focus-within:border-brand-400'>
              <button
                type='button'
                aria-label='-'
                onClick={() => stepWeight(-1)}
                className='w-11 h-full text-brand-600 text-[20px] font-bold cursor-pointer hover:bg-brand-50'
              >
                −
              </button>
              <span dir='ltr' className='flex-1 flex items-center justify-center gap-1 font-mono text-[15px] font-bold text-ink'>
                <input
                  id='quote-weight'
                  inputMode='decimal'
                  value={weight}
                  onChange={(e) => {
                    setWeight(e.target.value.replace(/[^\d.]/g, '').slice(0, 7));
                    reset();
                  }}
                  onBlur={() => setWeight(weightNum.toFixed(1))}
                  className='w-[6ch] text-center bg-transparent outline-none'
                />
                <span className='text-mute'>{t('quote.kg')}</span>
              </span>
              <button
                type='button'
                aria-label='+'
                onClick={() => stepWeight(1)}
                className='w-11 h-full text-brand-600 text-[20px] font-bold cursor-pointer hover:bg-brand-50'
              >
                +
              </button>
            </span>
          </div>
          <div className='flex flex-col gap-1.5'>
            <label htmlFor='quote-package' className='text-[13px] font-bold text-body'>
              {t('quote.package')}
            </label>
            <span className='relative block'>
              <select
                id='quote-package'
                value={pkg}
                onChange={(e) => {
                  setPkg(e.target.value);
                  reset();
                }}
                className={`${fieldCls} appearance-none ps-9 pe-8 cursor-pointer`}
              >
                {PACKAGES.map((p) => (
                  <option key={p} value={p}>
                    {t(`quote.packages.${p}`)}
                  </option>
                ))}
              </select>
              <Icon
                name='inventory_2'
                size={18}
                className='absolute start-3 top-1/2 -translate-y-1/2 text-brand-600 pointer-events-none'
              />
              <Icon
                name='expand_more'
                size={18}
                className='absolute end-2.5 top-1/2 -translate-y-1/2 text-mute pointer-events-none'
              />
            </span>
          </div>
        </div>

        {/* Status line */}
        <div className='flex items-center justify-between gap-2.5 pt-0.5 min-h-[21px]'>
          <span className='text-[14px] font-extrabold text-ink'>{head}</span>
          {status === 'loading' && (
            <span className='w-4 h-4 rounded-full border-2 border-brand-100 border-t-brand-600! animate-[moSpin_.7s_linear_infinite]' />
          )}
        </div>

        {/* Results */}
        <div className='flex flex-col gap-2 h-[276px] overflow-y-auto p-0.5 -m-0.5 hscroll' aria-live='polite'>
          {status === 'compare' && (
            <div className='flex-1 flex flex-col items-center justify-center gap-[22px] px-3.5 py-[22px] rounded-2xl bg-gradient-to-b from-brand-50 to-white shadow-[0_0_0_1px_#e0f2fe]'>
              <div className='flex items-center gap-2 w-full max-w-[420px]'>
                <span className='min-w-0 max-w-[38%] inline-flex items-center gap-[7px] px-[11px] py-[7px] rounded-full bg-white shadow-[0_0_0_1px_#bae6fd] text-[13px] font-bold text-ink'>
                  <span className='shrink-0 w-[9px] h-[9px] rounded-full bg-brand-600' />
                  <span className='truncate'>{cityName(from, lang)}</span>
                </span>
                <span className='flex-1 relative h-[26px] min-w-[30px]'>
                  <span className='absolute inset-x-0 top-1/2 border-t-2 border-dashed border-brand-300' />
                  <span className='absolute top-0 w-[26px] h-[26px] rounded-full bg-brand-600 text-white flex items-center justify-center shadow-[0_4px_10px_-3px_rgba(2,132,199,.6)] truck-run'>
                    <Icon name='local_shipping' size={15} flip />
                  </span>
                </span>
                <span className='min-w-0 max-w-[38%] inline-flex items-center gap-[7px] px-[11px] py-[7px] rounded-full bg-white shadow-[0_0_0_1px_#bae6fd] text-[13px] font-bold text-ink'>
                  <Icon name='location_on' size={14} fill className='text-brand-600 shrink-0' />
                  <span className='truncate'>{cityName(to, lang)}</span>
                </span>
              </div>
              <button
                type='button'
                onClick={compare}
                className='inline-flex items-center justify-center gap-2 h-[46px] px-6 rounded-xl bg-brand-600 text-white text-[14.5px] font-bold cursor-pointer shadow-[0_8px_20px_-8px_rgba(2,132,199,.6)] hover:bg-brand-700'
              >
                {t('quote.compare')}
                <Icon name='arrow_forward' size={18} flip />
              </button>
            </div>
          )}

          {status === 'loading' &&
            [0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className='grid shrink-0 grid-cols-[64px_minmax(0,1fr)_auto] gap-3 items-center px-3 py-2.5 rounded-[14px] shadow-[0_0_0_1px_#e2e8f0] h-[62px]'
              >
                <span className='shim w-16 h-7 rounded-md' style={{ animationDelay: `${i * 0.12}s` }} />
                <span className='flex flex-col gap-2'>
                  <span className='shim h-3 rounded-md' style={{ width: 70 + ((i * 17) % 40), animationDelay: `${i * 0.12}s` }} />
                  <span className='shim w-14 h-2.5 rounded' style={{ animationDelay: `${i * 0.12}s` }} />
                </span>
                <span className='shim w-[70px] h-[18px] rounded-md' style={{ animationDelay: `${i * 0.12}s` }} />
              </div>
            ))}

          {status === 'done' && result && (
            <>
              <RateRow
                index={0}
                highlight
                logo
                title={t('quote.rows.total')}
                sub={t('quote.rows.totalEta')}
                badge={t('quote.best')}
                price={result.total.toFixed(2)}
                unit={t('quote.sar')}
              />
              <RateRow
                index={1}
                icon='inventory_2'
                title={t('quote.rows.base')}
                sub={`${t('quote.rows.baseEta')} · ${weightNum} ${t('quote.kg')}`}
                price={result.base.toFixed(2)}
                unit={t('quote.sar')}
              />
              <RateRow
                index={2}
                icon='add_road'
                title={t('quote.rows.additional')}
                sub={t('quote.rows.additionalEta')}
                price={result.additional.toFixed(2)}
                unit={t('quote.sar')}
              />
              <RateRow
                index={3}
                icon='my_location'
                title={t('quote.rows.tracking')}
                sub={t('quote.rows.trackingEta')}
                price={<span className='text-[14px] text-ok'>{t('quote.rows.included')}</span>}
              />
            </>
          )}

          {status === 'limit' && (
            <StateCard tone='warn' icon='hourglass_top' text={t('quote.limit')}>
              <Link
                to='/create-account'
                className='inline-flex items-center h-[42px] px-5 rounded-xl bg-brand-600 text-white text-[14px] font-bold'
              >
                {t('quote.createAccount')}
              </Link>
            </StateCard>
          )}
          {status === 'error' && (
            <StateCard tone='bad' icon='wifi_off' text={t('quote.error')}>
              <button
                type='button'
                onClick={compare}
                className='h-[42px] px-5 rounded-xl bg-ink text-white text-[14px] font-bold cursor-pointer'
              >
                {t('quote.retry')}
              </button>
            </StateCard>
          )}
          {status === 'none' && <StateCard tone='info' icon='route' text={t('quote.none')} />}
        </div>

        <div className='flex items-center justify-end gap-3 flex-wrap'>
          <Link
            to='/create-shipment'
            className='inline-flex items-center gap-2 h-11 px-[18px] rounded-xl bg-ink text-white text-[14.5px] font-bold whitespace-nowrap transition-colors hover:bg-brand-600'
          >
            {t('quote.shipNow')}
            <Icon name='arrow_forward' size={18} flip />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default QuoteBox;
