export const formatMoney = (cents) => new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD',
}).format(cents / 100);

export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;
