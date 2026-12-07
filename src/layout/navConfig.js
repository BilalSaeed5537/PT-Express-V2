/**
 * Header mega-menus and footer columns.
 * Labels live in locales/<lang>/layout.json; this file holds icons and links.
 * Links that start with "/#" scroll to a homepage section.
 */
export const MEGA_MENUS = [
  {
    key: 'shipping',
    width: 920,
    groups: [
      {
        key: 'domestic',
        items: [
          { key: 'roadFreight', icon: 'local_shipping', to: '/#services' },
          { key: 'express', icon: 'bolt', to: '/#platform' },
          { key: 'lastMile', icon: 'pin_drop', to: '/#services' },
        ],
      },
      {
        key: 'afterShipping',
        items: [
          { key: 'liveTracking', icon: 'my_location', to: '/tracking' },
          { key: 'history', icon: 'history', to: '/profile' },
          { key: 'proof', icon: 'task_alt', to: '/#how' },
        ],
      },
    ],
    tools: [
      { key: 'quote', to: '/#top' },
      { key: 'createShipment', to: '/create-shipment' },
      { key: 'track', to: '/tracking' },
    ],
  },
  {
    key: 'freight',
    width: 620,
    groups: [
      {
        key: 'international',
        items: [
          { key: 'air', icon: 'flight', to: '/#platform' },
          { key: 'ocean', icon: 'directions_boat', to: '/#platform' },
          { key: 'customs', icon: 'description', to: '/#platform' },
        ],
      },
    ],
    tools: [
      { key: 'freightQuote', to: '/contact' },
      { key: 'talkToTeam', to: '/contact' },
    ],
  },
  {
    key: 'warehousing',
    width: 620,
    groups: [
      {
        key: 'fulfillment',
        items: [
          { key: 'storage', icon: 'warehouse', to: '/#services' },
          { key: 'pickPack', icon: 'inventory_2', to: '/#services' },
          { key: 'returns', icon: 'assignment_return', to: '/#services' },
        ],
      },
    ],
    tools: [
      { key: 'exploreWarehousing', to: '/#services' },
      { key: 'contactSales', to: '/contact' },
    ],
  },
  {
    key: 'company',
    width: 620,
    groups: [
      {
        key: 'ptexpress',
        items: [
          { key: 'about', icon: 'apartment', to: '/#why' },
          { key: 'network', icon: 'hub', to: '/#network' },
          { key: 'contact', icon: 'support_agent', to: '/contact' },
        ],
      },
    ],
    tools: [
      { key: 'terms', to: '/terms' },
      { key: 'privacy', to: '/privacy' },
    ],
  },
  {
    key: 'resources',
    width: 620,
    groups: [
      {
        key: 'learn',
        items: [
          { key: 'insights', icon: 'article', to: '/#resources' },
          { key: 'faq', icon: 'help', to: '/#faq' },
          { key: 'developers', icon: 'code', to: '/#developers' },
        ],
      },
    ],
    tools: [
      { key: 'helpCenter', to: '/contact' },
      { key: 'pricing', to: '/#pricing' },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    key: 'services',
    links: [
      { key: 'roadFreight', to: '/#services' },
      { key: 'express', to: '/#platform' },
      { key: 'air', to: '/#platform' },
      { key: 'ocean', to: '/#platform' },
      { key: 'warehousing', to: '/#services' },
      { key: 'lastMile', to: '/#services' },
    ],
  },
  {
    key: 'platform',
    links: [
      { key: 'quote', to: '/#top' },
      { key: 'createShipment', to: '/create-shipment' },
      { key: 'tracking', to: '/tracking' },
      { key: 'account', to: '/profile' },
      { key: 'pricing', to: '/#pricing' },
    ],
  },
  {
    key: 'resources',
    links: [
      { key: 'insights', to: '/#resources' },
      { key: 'faq', to: '/#faq' },
      { key: 'developers', to: '/#developers' },
      { key: 'help', to: '/contact' },
    ],
  },
  {
    key: 'company',
    links: [
      { key: 'about', to: '/#why' },
      { key: 'network', to: '/#network' },
      { key: 'contact', to: '/contact' },
    ],
  },
  {
    key: 'legal',
    links: [
      { key: 'terms', to: '/terms' },
      { key: 'privacy', to: '/privacy' },
    ],
  },
];
