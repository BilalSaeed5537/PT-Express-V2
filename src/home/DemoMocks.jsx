import React from 'react';
import { useTranslation } from 'react-i18next';
import { Icon } from '../ui/primitives';

/* Product mock-ups drawn at a fixed 900 × 591 canvas and scaled to fit by <Demos>.
   All figures here are illustrative. */

const Card = ({ className = '', children }) => (
  <div className={`rounded-[14px] bg-white shadow-[0_0_0_1px_#e2e8f0] ${className}`}>{children}</div>
);

const StatusDot = ({ color, live }) => (
  <span
    className={`w-1.5 h-1.5 rounded-full bg-current ${live ? 'animate-[moLive_1.8s_ease-in-out_infinite]' : ''}`}
    style={{ color }}
  />
);

/* ── Customer dashboard ─────────────────────────────────────────────────── */
export function DashboardMock() {
  const { t } = useTranslation('home');
  const m = (k) => t(`demos.mock.${k}`);

  const tiles = [
    { icon: 'local_shipping', label: m('active'), value: '128', foot: <><span dir='ltr' className='font-mono'>▲ 12.4%</span> {m('activeTrend')}</>, tone: 'text-ok' },
    { icon: 'task_alt', label: m('delivered'), value: '86', foot: <><span dir='ltr' className='font-mono'>96.2%</span> {m('deliveredRate')}</>, tone: 'text-mute' },
    { icon: 'payments', label: m('spend'), value: '12.4K', foot: <span dir='ltr' className='font-mono'>▲ 5.6%</span>, tone: 'text-ok' },
  ];
  const pipeline = [
    { label: m('created'), n: 24 },
    { label: m('pickedUp'), n: 31 },
    { label: m('inTransit'), n: 52 },
    { label: m('outForDelivery'), n: 21 },
    { label: m('deliveredShort'), n: 86 },
  ];
  const hubs = [
    { name: 'Riyadh', v: 97 },
    { name: 'Jeddah', v: 95 },
    { name: 'Dammam', v: 94 },
    { name: 'Madinah', v: 96 },
  ];
  const rows = [
    { id: 'SHP-F25E3179', route: 'Riyadh → Jeddah', status: m('outForDelivery'), color: '#0369a1', live: true },
    { id: 'SHP-A81C2207', route: 'Dammam → Riyadh', status: m('inTransit'), color: '#0284c7', live: true },
    { id: 'SHP-7D3B9910', route: 'Riyadh', status: m('deliveredShort'), color: '#15803d' },
    { id: 'SHP-C4E61B52', route: 'Madinah → Tabuk', status: m('pickedUp'), color: '#7c3aed' },
    { id: 'SHP-09BF4E31', route: 'Jeddah', status: m('created'), color: '#64748b' },
  ];

  return (
    <div className='w-full h-full grid grid-cols-[60px_minmax(0,1fr)] bg-paper text-start'>
      <div className='flex flex-col items-center gap-2 py-4 border-e border-line bg-white'>
        <span className='w-9 h-9 rounded-[10px] bg-white shadow-[0_0_0_1px_#e2e8f0] flex items-center justify-center mb-2 overflow-hidden'>
          <img src='/logo.png' alt='' className='w-[82%] h-[82%] object-contain' />
        </span>
        {['space_dashboard', 'local_shipping', 'my_location', 'receipt_long', 'settings'].map((ic, i) => (
          <span
            key={ic}
            className={`w-9 h-9 rounded-[10px] flex items-center justify-center ${i === 0 ? 'bg-brand-100 text-brand-600' : 'text-mute'}`}
          >
            <Icon name={ic} size={20} />
          </span>
        ))}
      </div>

      <div className='flex flex-col gap-2.5 px-[18px] py-3.5 min-w-0 min-h-0 overflow-hidden'>
        <div className='flex items-center justify-between gap-3'>
          <span className='flex items-center gap-2.5'>
            <span className='text-[18px] font-extrabold text-ink'>{m('operations')}</span>
            <span className='flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-ok-soft text-ok text-[11.5px] font-extrabold'>
              <StatusDot color='currentColor' live />
              {m('live')}
            </span>
          </span>
          <span className='flex gap-0.5 p-[3px] rounded-[10px] bg-brand-50 shadow-[0_0_0_1px_#e0f2fe]'>
            {[m('today'), m('d7'), m('d30')].map((lbl, i) => (
              <span
                key={lbl}
                className={`px-[11px] py-[5px] rounded-[7px] text-[12px] font-bold ${i === 0 ? 'bg-white text-ink shadow-[0_2px_6px_rgba(2,132,199,.12)]' : 'text-mute'}`}
              >
                {lbl}
              </span>
            ))}
          </span>
        </div>

        <div className='grid grid-cols-3 gap-2.5'>
          {tiles.map((tile) => (
            <Card key={tile.label} className='flex flex-col gap-1.5 px-3 py-[11px]'>
              <span className='flex items-center gap-2'>
                <span className='w-[26px] h-[26px] rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center'>
                  <Icon name={tile.icon} size={16} />
                </span>
                <span className='text-[12.5px] font-semibold text-body'>{tile.label}</span>
              </span>
              <span dir='ltr' className='font-mono text-[26px] font-extrabold text-ink leading-none text-start'>
                {tile.value}
              </span>
              <span className={`text-[11.5px] font-semibold ${tile.tone}`}>{tile.foot}</span>
            </Card>
          ))}
        </div>

        <div className='flex items-center gap-3.5 px-3.5 py-2 rounded-[14px] bg-warn-soft shadow-[0_0_0_1px_#fde7b0]'>
          <span className='w-7 h-7 rounded-lg bg-white text-amber-600 flex items-center justify-center'>
            <Icon name='error' size={17} />
          </span>
          <span className='text-[13px] font-extrabold text-ink'>3 {m('attention')}</span>
          <span className='text-[12.5px] text-body flex-1 truncate'>{m('attentionText')}</span>
          <span className='px-3 py-1 rounded-lg bg-ink text-white text-[12px] font-bold'>{m('review')}</span>
        </div>

        <div className='grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-2.5 flex-1 min-h-0'>
          <Card className='flex flex-col gap-3 p-3.5'>
            <span className='text-[13.5px] font-extrabold text-ink'>{m('pipeline')}</span>
            <div className='grid grid-cols-5 gap-1.5'>
              {pipeline.map((p, i) => (
                <div key={p.label} className='flex flex-col gap-1'>
                  <span className={`h-1.5 rounded-full ${i < 4 ? 'bg-brand-500' : 'bg-ok'}`} style={{ opacity: 0.45 + i * 0.13 }} />
                  <span dir='ltr' className='font-mono text-[15px] font-extrabold text-ink text-start'>
                    {p.n}
                  </span>
                  <span className='text-[10.5px] font-semibold text-mute leading-tight'>{p.label}</span>
                </div>
              ))}
            </div>
            <span className='text-[13.5px] font-extrabold text-ink mt-1'>{m('onTime')}</span>
            <div className='flex flex-col gap-2'>
              {hubs.map((h) => (
                <div key={h.name} className='grid grid-cols-[64px_minmax(0,1fr)_38px] items-center gap-2'>
                  <span className='text-[12px] font-semibold text-body'>{h.name}</span>
                  <span className='h-2 rounded-full bg-brand-50 overflow-hidden'>
                    <span className='block h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-400' style={{ width: `${h.v}%` }} />
                  </span>
                  <span dir='ltr' className='font-mono text-[12px] font-bold text-ink text-end'>
                    {h.v}%
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card className='flex flex-col px-3.5 py-3 min-h-0'>
            <span className='flex items-center justify-between mb-1'>
              <span className='text-[13.5px] font-extrabold text-ink'>{m('recent')}</span>
              <span className='text-[12px] font-bold text-brand-600'>{m('viewAll')}</span>
            </span>
            {rows.map((r) => (
              <div key={r.id} className='grid grid-cols-[auto_minmax(0,1fr)_auto] gap-2.5 items-center py-2.5 border-b border-line-soft last:border-0'>
                <span dir='ltr' className='font-mono text-[12.5px] font-extrabold text-ink'>
                  {r.id}
                </span>
                <span className='text-[12px] text-mute truncate'>{r.route}</span>
                <span className='flex items-center gap-1.5 text-[12px] font-bold whitespace-nowrap' style={{ color: r.color }}>
                  <StatusDot color='currentColor' live={r.live} />
                  {r.status}
                </span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ── Live tracking ──────────────────────────────────────────────────────── */
export function TrackingMock() {
  const { t } = useTranslation('home');
  const m = (k) => t(`demos.mock.${k}`);
  const events = [
    { title: m('ev1'), place: m('ev1Place'), time: '10:42', on: true },
    { title: m('ev2'), place: m('ev2Place'), time: '07:15' },
    { title: m('ev3'), place: m('ev3Place'), time: '22:30' },
    { title: m('ev4'), place: m('ev4Place'), time: '18:05' },
  ];

  return (
    <div className='w-full h-full flex flex-col gap-3 p-[18px] bg-paper text-start'>
      <div className='flex items-center justify-between gap-3'>
        <span className='flex items-center gap-3'>
          <span className='w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center'>
            <Icon name='package_2' size={22} />
          </span>
          <span className='flex flex-col'>
            <span className='text-[18px] font-extrabold text-ink'>{m('trackTitle')}</span>
            <span className='text-[12.5px] text-mute'>
              {m('eta')} · <b className='text-ink'>{m('etaValue')}</b>
            </span>
          </span>
        </span>
        <span className='flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-100 text-brand-700 text-[12.5px] font-extrabold'>
          <StatusDot color='currentColor' live />
          {m('outForDelivery')}
        </span>
      </div>

      <div className='grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-3 flex-1 min-h-0'>
        {/* Map */}
        <Card className='relative overflow-hidden'>
          <div className='absolute inset-0 bg-[radial-gradient(rgba(14,165,233,.18)_1.2px,transparent_1.4px)] bg-[length:20px_20px]' />
          <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(56,189,248,.18),transparent_60%)]' />
          <svg viewBox='0 0 400 300' className='absolute inset-0 w-full h-full' preserveAspectRatio='none' aria-hidden='true'>
            <path d='M 330 60 C 260 80, 250 170, 180 190 S 90 230, 70 250' fill='none' stroke='#bae6fd' strokeWidth='6' strokeLinecap='round' />
            <path
              d='M 330 60 C 260 80, 250 170, 180 190 S 90 230, 70 250'
              fill='none'
              stroke='#0284c7'
              strokeWidth='4'
              strokeLinecap='round'
              strokeDasharray='8 10'
              style={{ animation: 'dashMove 1.2s linear infinite' }}
            />
          </svg>
          {/* Origin: Riyadh (top-right), destination: Jeddah (bottom-left) */}
          <span className='absolute top-[22%] left-[82.5%] -translate-x-1/2 -translate-y-full flex flex-col items-center' dir='ltr'>
            <span className='px-2 py-0.5 rounded-md bg-white text-[11px] font-bold text-ink shadow mb-1'>Riyadh</span>
            <span className='relative w-3.5 h-3.5 rounded-full bg-brand-600 border-2 border-white shadow' />
          </span>
          <span className='absolute top-[86%] left-[17.5%] -translate-x-1/2 -translate-y-full flex flex-col items-center' dir='ltr'>
            <span className='px-2 py-0.5 rounded-md bg-ink text-[11px] font-bold text-white shadow mb-1'>Jeddah</span>
            <span className='relative flex items-center justify-center animate-[lhPin_2s_ease-in-out_infinite]'>
              <span className='absolute w-8 h-8 rounded-full bg-brand-400/40 animate-[lhPulse_1.8s_ease-out_infinite]' />
              <Icon name='location_on' size={30} fill className='text-brand-700 relative' />
            </span>
          </span>
          <span className='absolute top-[63%] left-[45%] -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-[0_8px_20px_rgba(2,132,199,.35)] flex items-center justify-center text-brand-600'>
            <Icon name='local_shipping' size={20} className='-scale-x-100' />
          </span>
        </Card>

        {/* Timeline */}
        <Card className='flex flex-col p-4 min-h-0'>
          <span className='text-[13.5px] font-extrabold text-ink mb-2'>{m('history')}</span>
          <div className='flex flex-col'>
            {events.map((ev, i) => (
              <div key={i} className='grid grid-cols-[22px_minmax(0,1fr)_auto] gap-3'>
                <span className='flex flex-col items-center'>
                  <span
                    className={`w-3.5 h-3.5 rounded-full mt-1 border-2 ${ev.on ? 'bg-brand-600 border-brand-200 animate-[moLive_1.8s_ease-in-out_infinite]' : 'bg-white border-brand-300'}`}
                  />
                  {i < events.length - 1 && <span className='w-0.5 flex-1 bg-brand-100 my-1' />}
                </span>
                <span className='flex flex-col pb-4'>
                  <span className={`text-[13.5px] font-bold ${ev.on ? 'text-brand-700' : 'text-ink'}`}>{ev.title}</span>
                  <span className='text-[12px] text-mute'>{ev.place}</span>
                </span>
                <span dir='ltr' className='font-mono text-[12px] font-semibold text-mute pt-0.5'>
                  {ev.time}
                </span>
              </div>
            ))}
          </div>
          <div className='mt-auto grid grid-cols-3 gap-2 pt-3 border-t border-line-soft'>
            {[
              [m('origin'), 'Riyadh'],
              [m('destination'), 'Jeddah'],
              [m('service'), m('serviceValue')],
            ].map(([k, v]) => (
              <span key={k} className='flex flex-col'>
                <span className='text-[11px] font-semibold text-mute'>{k}</span>
                <span className='text-[13px] font-extrabold text-ink'>{v}</span>
              </span>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ── Shipment booking ───────────────────────────────────────────────────── */
function Party({ icon, title, name, city, phone }) {
  return (
    <Card className='flex flex-col gap-2.5 p-3.5'>
      <span className='flex items-center gap-2 text-[13px] font-extrabold text-ink'>
        <span className='w-7 h-7 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center'>
          <Icon name={icon} size={17} />
        </span>
        {title}
      </span>
      {[name, city].map((v) => (
        <span key={v} className='h-9 px-3 rounded-lg border border-line-2 bg-white flex items-center text-[13px] font-semibold text-ink'>
          {v}
        </span>
      ))}
      <span dir='ltr' className='h-9 px-3 rounded-lg border border-line-2 bg-white flex items-center gap-2 text-[13px] font-semibold text-ink'>
        <span className='text-mute'>+966</span>
        {phone}
      </span>
    </Card>
  );
}

export function BookingMock() {
  const { t } = useTranslation('home');
  const m = (k) => t(`demos.mock.${k}`);
  const q = (k) => t(`quote.${k}`);

  return (
    <div className='w-full h-full flex flex-col gap-3 p-[18px] bg-paper text-start'>
      <div className='flex items-center justify-between'>
        <span className='text-[18px] font-extrabold text-ink'>{m('bookTitle')}</span>
        <span className='flex items-center gap-1.5'>
          {[1, 2, 3].map((n) => (
            <React.Fragment key={n}>
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-extrabold ${n < 3 ? 'bg-brand-600 text-white' : 'bg-white text-mute shadow-[0_0_0_1px_#e2e8f0]'}`}
              >
                {n < 3 ? <Icon name='check' size={15} /> : n}
              </span>
              {n < 3 && <span className={`w-8 h-0.5 rounded ${n < 2 ? 'bg-brand-600' : 'bg-brand-300'}`} />}
            </React.Fragment>
          ))}
        </span>
      </div>

      <div className='grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,.95fr)] gap-3 flex-1 min-h-0'>
        <Party icon='outbox' title={m('sender')} name={m('senderName')} city={m('senderCity')} phone='50 123 4567' />
        <Party icon='move_to_inbox' title={m('receiver')} name={m('receiverName')} city={m('receiverCity')} phone='55 987 6543' />

        <div className='row-span-2 flex flex-col gap-3'>
          <Card className='flex flex-col gap-2.5 p-3.5'>
            <span className='text-[13px] font-extrabold text-ink'>{m('summary')}</span>
            {[
              [m('base'), '45.00'],
              [m('additional'), '12.50'],
            ].map(([k, v]) => (
              <span key={k} className='flex justify-between text-[13px] text-body'>
                {k}
                <span dir='ltr' className='font-mono font-bold text-ink'>
                  {v} SAR
                </span>
              </span>
            ))}
            <span className='flex justify-between items-baseline pt-2.5 border-t border-line-soft'>
              <span className='text-[14px] font-extrabold text-ink'>{m('total')}</span>
              <span dir='ltr' className='font-extrabold text-[24px] text-ink'>
                57.50 <span className='text-[12px] text-mute'>SAR</span>
              </span>
            </span>
            <span className='relative overflow-hidden h-11 rounded-xl bg-brand-600 text-white text-[14px] font-bold flex items-center justify-center gap-2'>
              <span className='absolute inset-y-0 left-0 w-[40%] bg-[linear-gradient(100deg,rgba(255,255,255,0),rgba(255,255,255,.45),rgba(255,255,255,0))] animate-[moSheen_3.5s_ease-in-out_1s_infinite]' />
              <span className='relative'>{m('confirm')}</span>
            </span>
          </Card>
          <Card className='flex items-center gap-3 p-3.5 bg-brand-50'>
            <span className='w-9 h-9 rounded-xl bg-white text-brand-600 flex items-center justify-center'>
              <Icon name='verified' size={20} />
            </span>
            <span className='text-[12.5px] font-semibold text-body leading-snug'>{t('smart.address.verified')}</span>
          </Card>
        </div>

        <Card className='col-span-2 flex flex-col gap-3 p-3.5'>
          <span className='text-[13px] font-extrabold text-ink'>{m('packageType')}</span>
          <span className='flex gap-2 flex-wrap'>
            {['custom-box', 'palette-standard', 'palette-euro'].map((p, i) => (
              <span
                key={p}
                className={`flex items-center gap-2 h-10 px-3.5 rounded-xl text-[13px] font-bold ${i === 0 ? 'bg-brand-600 text-white' : 'bg-white text-ink shadow-[0_0_0_1px_#e2e8f0]'}`}
              >
                <Icon name={i === 0 ? 'package_2' : 'pallet'} size={17} />
                {q(`packages.${p}`)}
              </span>
            ))}
          </span>
          <span className='flex items-center gap-3'>
            <span className='text-[13px] font-extrabold text-ink'>{m('weightLabel')}</span>
            <span dir='ltr' className='h-10 px-3 rounded-xl border-[1.5px] border-brand-400 shadow-[0_0_0_3px_#e0f2fe] flex items-center gap-1 font-mono text-[14px] font-bold text-ink'>
              12.5
              <span className='w-[1.5px] h-4 bg-brand-600 animate-[moBlink_1s_steps(1)_infinite]' />
              <span className='text-mute ms-1'>kg</span>
            </span>
          </span>
        </Card>
      </div>
    </div>
  );
}
