import { servicesDetailed } from './mockData';

/**
 * Current promotion shown in the top bar and on /gutscheine/.
 * Change the text or dates here for the next campaign. The bar hides itself
 * outside `validFrom`–`validUntil` (both days inclusive, local time).
 */
const SIXTY_MIN = '60 min';
const sixtyMinutePrice = (slug) =>
  servicesDetailed[slug]?.pricing.find((p) => p.duration === SIXTY_MIN)?.price ?? 0;

const COUPLE_PRICE = 2 * sixtyMinutePrice('ganzkoerpermassage');

export const PROMO = {
  id: 'zeit-zu-zweit-weihnachten-2026',
  validFrom: '2026-12-01',
  validUntil: '2026-12-24',
  eyebrow: 'Weihnachten',
  title: 'Zeit zu Zweit verschenken',
  titleShort: 'Zeit zu Zweit',
  detail: `2 × 60 Min. Massage ab ${COUPLE_PRICE} € – sofort per E-Mail`,
  detailShort: `2 × 60 Min. ab ${COUPLE_PRICE} €`,
  ctaLabel: 'Gutschein sichern',
  href: '/gutscheine/#zeit-zu-zweit',
  couplePrice: COUPLE_PRICE,
};

/** Height of the promo bar in px; the fixed header is pushed down by this much. */
export const PROMO_BAR_HEIGHT = 40;

const endOfDay = (isoDate) => {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day, 23, 59, 59);
};
const startOfDay = (isoDate) => {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day);
};

/** @returns {boolean} true while today lies inside the promo window. */
export const isPromoActive = (now = new Date()) =>
  COUPLE_PRICE > 0 && now >= startOfDay(PROMO.validFrom) && now <= endOfDay(PROMO.validUntil);
