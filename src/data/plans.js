/**
 * PLACEHOLDER plan prices (SAR) used by the savings calculator and the pricing cards.
 * Replace with PT Express's real pricing.
 *   monthly – subscription fee when billed monthly
 *   yearly  – subscription fee per month when billed yearly
 *   perShipment – average price per shipment on the plan
 * Plan names and features are in locales/<lang>/home.json (savings.plans / pricing.plans).
 */
export const PLANS = [
  { id: 'starter', monthly: 0, yearly: 0, perShipment: 18 },
  { id: 'business', monthly: 249, yearly: 212, perShipment: 16 },
  { id: 'enterprise', monthly: 499, yearly: 424, perShipment: 14 },
];

export const POPULAR_PLAN = 1;
