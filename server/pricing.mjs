export const defaults = { unitPrice: 4000, deliveryFee: 2000, currency: 'USD' };
export async function readPricing(db, lock = false) {
  try {
    const { rows } = await db.query('SELECT unit_price, delivery_fee FROM veyrase.pricing WHERE id = 1' + (lock ? ' FOR SHARE' : ''));
    if (rows[0]) return { unitPrice: rows[0].unit_price, deliveryFee: rows[0].delivery_fee, currency: 'USD', configured: true };
    return { ...defaults, configured: false };
  } catch (error) {
    if (error.code !== '42P01') throw error;
    return { ...defaults, configured: false };
  }
}
export function validPricing(data) {
  return Number.isSafeInteger(data.unitPrice) && data.unitPrice >= 1 && data.unitPrice <= 1000000 &&
    Number.isSafeInteger(data.deliveryFee) && data.deliveryFee >= 0 && data.deliveryFee <= 1000000;
}

const destinations = {
  US: ['US'],
  EU: 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE'.split(' '),
  RU: ['RU'],
  BY: ['BY']
};

export function validMarket(code) {
  return typeof code === 'string' && Object.hasOwn(destinations, code);
}
export function marketCountries(code) {
  const names = new Intl.DisplayNames(['en'], { type: 'region' });
  return destinations[code].map(id => names.of(id)).sort();
}
export function regionalPricing(code, usdPrices) {
  if (code === 'RU') return { currency: 'RUB', unitPrice: 300000, deliveryFee: 100000, deliveryFeeMax: 150000 };
  if (code === 'BY') return { currency: 'BYN', unitPrice: 10500, deliveryFee: 0 };
  return usdPrices;
}
