import { amount } from './order.js'

const MAX = 100

export default function Stepper({ product, qty, onChange }) {
  const { name, unit, step } = product
  const change = (by) => onChange(Math.min(MAX, Math.max(0, Math.round((qty + by) * 100) / 100)))
  return (
    <div className="stepper" role="group" aria-label={`Quantity of ${name}`}>
      <button type="button" onClick={() => change(-step)} disabled={qty === 0} aria-label={`Less ${name}`}>−</button>
      <output aria-live="polite">{qty === 0 ? '0' : amount(qty, unit)}</output>
      <button type="button" onClick={() => change(step)} disabled={qty >= MAX} aria-label={`More ${name}`}>+</button>
    </div>
  )
}
