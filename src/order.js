import { farm } from './config.js'

export const money = (n) =>
  new Intl.NumberFormat(farm.locale, {
    style: 'currency',
    currency: farm.currency,
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(n)

export const amount = (qty, unit) => {
  if (unit === 'kg') return `${qty} kg`
  if (qty === 1) return `1 ${unit}`
  return `${qty} ${unit}${/(ch|sh|s|x)$/.test(unit) ? 'es' : 's'}`
}

export const orderLines = (products, quantities) =>
  products
    .filter((p) => p.availability !== 'out' && quantities[p.id] > 0)
    .map((p) => ({ ...p, qty: quantities[p.id], total: Math.round(p.price * quantities[p.id] * 100) / 100 }))

export const orderTotal = (lines) => Math.round(lines.reduce((sum, l) => sum + l.total, 0) * 100) / 100

export const newReference = () => {
  const now = new Date()
  const day = [now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('')
  return `VF-${day}-${Math.floor(1000 + Math.random() * 9000)}`
}

export const orderText = ({ reference, customer, lines, total }) =>
  [
    `Order ${reference}`,
    `Placed: ${new Date().toLocaleString(farm.locale, { dateStyle: 'full', timeStyle: 'short' })}`,
    '',
    'ITEMS',
    ...lines.map((l) => `- ${l.name}: ${amount(l.qty, l.unit)} x ${money(l.price)} per ${l.unit} = ${money(l.total)}`),
    '',
    `TOTAL: ${money(total)}`,
    '',
    'CUSTOMER',
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Email: ${customer.email || 'not given'}`,
    `Notes: ${customer.notes || 'none'}`,
  ].join('\n')

const orderSubject = (order) => `Order ${order.reference}: ${order.customer.name}, ${money(order.total)}`

export const orderMailto = (order) =>
  `mailto:${farm.email}?subject=${encodeURIComponent(orderSubject(order))}&body=${encodeURIComponent(
    orderText(order).replaceAll('\n', '\r\n'),
  )}`

const whatsappDigits = farm.whatsapp.replace(/\D/g, '')

export const whatsappLink = (text = '') =>
  `https://wa.me/${whatsappDigits}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const orderWhatsapp = (order) => whatsappLink(`Hi ${farm.name}, I'd like to place this order.\n\n${orderText(order)}`)

// Resolves only when the email service has accepted the order.
export async function sendOrder(order, botcheck) {
  if (!farm.web3formsKey) throw new Error('web3formsKey is not set in src/config.js')

  const payload = {
    access_key: farm.web3formsKey,
    subject: orderSubject(order),
    from_name: `${farm.name} website`,
    message: orderText(order),
    botcheck,
  }
  if (order.customer.email) payload.replyto = order.customer.email

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20000),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok || !result.success) throw new Error(result.message || `Email service returned ${response.status}`)
}
