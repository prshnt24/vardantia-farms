import { useEffect, useRef, useState } from 'react'
import { farm } from './config.js'
import { amount, money, newReference, orderMailto, orderWhatsapp, sendOrder } from './order.js'
import Stepper from './Stepper.jsx'

const emptyCustomer = { name: '', phone: '', email: '', notes: '' }

const validate = (c, lines) => {
  const errors = {}
  if (!lines.length) errors.items = 'Add at least one vegetable to your order.'
  if (!c.name.trim()) errors.name = 'Enter your name.'
  if (c.phone.replace(/\D/g, '').length < 7) errors.phone = 'Enter a phone number we can reach you on.'
  if (c.email.trim() && !/^\S+@\S+\.\S+$/.test(c.email.trim())) errors.email = 'Check the email address, or leave it empty.'
  return errors
}

function Field({ id, label, error, multiline, ...props }) {
  const Input = multiline ? 'textarea' : 'input'
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Input id={id} name={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...props} />
      {error && <p className="error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}

function Confirmation({ order }) {
  const heading = useRef(null)
  useEffect(() => {
    heading.current.focus({ preventScroll: true })
    heading.current.closest('section').scrollIntoView()
  }, [])
  return (
    <div className="confirmation">
      <h2 ref={heading} tabIndex={-1}>Order sent. Thank you, {order.customer.name}.</h2>
      <p>
        Your order number is <strong>{order.reference}</strong>. We’ll contact you on {order.customer.phone} to confirm it.
      </p>
      <ul className="lines">
        {order.lines.map((l) => (
          <li key={l.id}>
            <span>{l.name}, {amount(l.qty, l.unit)}</span>
            <span>{money(l.total)}</span>
          </li>
        ))}
      </ul>
      <p className="total"><span>Total</span><strong>{money(order.total)}</strong></p>
      <p>Need to change something? Call {farm.phone} and mention your order number.</p>
      <p className="wa-prompt">Want us to see it sooner? Send a copy straight to our WhatsApp.</p>
      <div className="actions">
        <a className="button button-wa" href={orderWhatsapp(order)} target="_blank" rel="noreferrer">Send a copy on WhatsApp</a>
        <a className="button button-quiet" href="#vegetables">Start another order</a>
      </div>
    </div>
  )
}

export default function OrderForm({ lines, total, setQty, sentOrder, onSent }) {
  const [customer, setCustomer] = useState(emptyCustomer)
  const [showErrors, setShowErrors] = useState(false)
  const [sending, setSending] = useState(false)
  const [failedOrder, setFailedOrder] = useState(null)
  const form = useRef(null)

  if (sentOrder) return <Confirmation order={sentOrder} />

  const errors = showErrors ? validate(customer, lines) : {}
  const bind = (id) => ({
    id,
    value: customer[id],
    error: errors[id],
    onChange: (e) => setCustomer({ ...customer, [id]: e.target.value }),
  })

  const submit = async (e) => {
    e.preventDefault()
    if (sending) return
    setFailedOrder(null)
    const problems = validate(customer, lines)
    const first = Object.keys(problems)[0]
    if (first) {
      setShowErrors(true)
      form.current.querySelector(first === 'items' ? '#order-items' : `#${first}`).focus()
      return
    }
    const trimmed = Object.fromEntries(Object.entries(customer).map(([k, v]) => [k, v.trim()]))
    const order = { reference: newReference(), customer: trimmed, lines, total }
    setSending(true)
    try {
      await sendOrder(order, form.current.elements.botcheck.checked)
      setCustomer(emptyCustomer)
      setShowErrors(false)
      onSent(order)
    } catch (error) {
      console.error('Order was not sent:', error)
      setFailedOrder(order)
    } finally {
      setSending(false)
    }
  }

  return (
    <form ref={form} onSubmit={submit} noValidate>
      <h2>Your order</h2>
      <fieldset className="order-grid" disabled={sending}>
        <div className="summary" id="order-items" tabIndex={-1}>
          {lines.length === 0 ? (
            <p className="empty">Nothing here yet. <a href="#vegetables">Choose your produce</a> and they’ll appear here.</p>
          ) : (
            <>
              <ul className="lines">
                {lines.map((l) => (
                  <li key={l.id}>
                    <span className="line-name">{l.name}</span>
                    <Stepper product={l} qty={l.qty} onChange={(q) => setQty(l.id, q)} />
                    <span className="line-total">{money(l.total)}</span>
                  </li>
                ))}
              </ul>
              <p className="total"><span>Total</span><strong>{money(total)}</strong></p>
            </>
          )}
          {errors.items && <p className="error" role="alert">{errors.items}</p>}
        </div>

        <div className="details">
          <Field label="Name" autoComplete="name" required {...bind('name')} />
          <Field label="Phone" type="tel" autoComplete="tel" required {...bind('phone')} />
          <Field label="Email (optional)" type="email" autoComplete="email" {...bind('email')} />
          <Field label="Notes (optional)" multiline rows={3} placeholder="Collection place (Pukekohe or Manurewa), day, flowers, or anything else" {...bind('notes')} />
          <input type="checkbox" name="botcheck" className="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="button" type="submit">{sending ? 'Sending order…' : 'Send order'}</button>
          <p className="hint">No payment is taken here. We’ll contact you to confirm your order.</p>
          {failedOrder && (
            <div className="failed" role="alert">
              <p><strong>Your order wasn’t sent.</strong> Check your connection and try again, or send it another way:</p>
              <p>
                <a href={orderWhatsapp(failedOrder)} target="_blank" rel="noreferrer">Send this order on WhatsApp</a>,{' '}
                <a href={orderMailto(failedOrder)}>email it</a>, or call {farm.phone}.
              </p>
            </div>
          )}
        </div>
      </fieldset>
    </form>
  )
}
