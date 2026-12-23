export const regions = { US: '美国', JP: '日本', TW: '台湾', MULTI: '多地区', HK: '香港', OTHER: '其他' };
export const currencySymbols = { USD: 'US$', CNY: '¥', CAD: 'C$', EUR: '€', JPY: 'JP¥', TWD: 'NT$' };
export const cycleName = n => ({1:'月',3:'季',6:'半年',12:'年',24:'两年',36:'三年'})[n] ?? (n+'个月');
export const money = (value,currency) => (currencySymbols[currency] ?? currency+' ') + value.toFixed(2);
export const staleDays = 14;
export function isStale(date, today = new Date()) {
  // Compare civil calendar dates in China time, not elapsed seconds from a visitor's timezone.
  const todayCN = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(today);
  return (Date.parse(todayCN)-Date.parse(date))/86400000 > staleDays;
}
export function validateDeals(rows, now = new Date()) {
  if (!Array.isArray(rows) || !rows.length) throw Error('VPS catalog must be a nonempty array');
  const ids = new Set(); const allowedCycles = [1,3,6,12,24,36];
  const todayCN = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
  for (const r of rows) {
    const error = msg => { throw Error(`VPS catalog ${r?.id ?? '?'}: ${msg}`); };
    if (!r || typeof r!=='object') error('record is not an object');
    if (typeof r.id!=='string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.id) || ids.has(r.id)) error('invalid/duplicate ID'); ids.add(r.id);
    for (const key of ['name','configuration','route','evidence','priceLabel','renewal','notes']) if (typeof r[key]!=='string' || !r[key].trim()) error('missing '+key);
    if (!Object.hasOwn(regions,r.region) || !['优化线路','建站'].includes(r.purpose)) error('invalid region or purpose');
    if (!Array.isArray(r.routeFamilies)||!r.routeFamilies.length||r.routeFamilies.some(x=>typeof x!=='string'||!x.trim())) error('invalid route families');
    if (!Object.hasOwn(currencySymbols,r.currency) || !Number.isFinite(r.price) || r.price <= 0 || !allowedCycles.includes(r.billingMonths)) error('invalid price/currency/cycle');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.lastChecked) || !Number.isFinite(Date.parse(r.lastChecked)) || new Date(r.lastChecked).toISOString().slice(0,10)!==r.lastChecked || r.lastChecked>todayCN) error('invalid or future date');
    if (!['曾可购','缺货','待确认'].includes(r.observedStock)) error('invalid observed stock');
    for (const key of ['source',...(r.routeSource?['routeSource']:[])]) {
      let u; try { u = new URL(r[key]); } catch { error('missing/invalid source URL'); }
      if (u.protocol!=='https:'||u.username||u.password||/^(localhost|\d+\.\d+\.\d+\.\d+)$/.test(u.hostname)||u.hostname.includes(':')||[...u.searchParams.keys()].some(k=>/aff|referr|token|secret|password|session|subscr/i.test(k))) error('unsafe or affiliate source');
    }
  }
  return rows;
}
