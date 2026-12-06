import all from 'world-countries'

export const countries = all
  .filter((c) => c.unMember || ['VA', 'PS'].includes(c.cca2))
  .map((c) => ({
    code: c.cca2,
    name: c.name.common,
    capital: c.capital[0],
    region: c.region,
    flag: `https://flagcdn.com/w320/${c.cca2.toLowerCase()}.png`,
    currencyCode: Object.keys(c.currencies || {})[0],
currency: Object.values(c.currencies || {}).map((x) => x.name).join(', '),
languages: Object.values(c.languages || {}).join(', '),
area: c.area,
  }))
  .sort((a, b) => a.name.localeCompare(b.name))