const eur = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
const eur2 = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 })
const num = new Intl.NumberFormat('pt-PT', { useGrouping: 'always' } as Intl.NumberFormatOptions)
const dec = new Intl.NumberFormat('pt-PT', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export const money = (n: number) => eur.format(n)
export const money2 = (n: number) => eur2.format(n)
export const int = (n: number) => num.format(Math.round(n))
export const one = (n: number) => dec.format(n)
export const km = (n: number) => `${int(n)} km`

export const TAN = 0.079

export function monthly(principal: number, months: number, rate = TAN) {
  if (principal <= 0) return 0
  const r = rate / 12
  return (principal * r) / (1 - Math.pow(1 + r, -months))
}

export const pad = (n: number) => String(n).padStart(2, '0')
