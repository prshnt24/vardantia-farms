import { useState } from 'react'
import { farm } from './config.js'
import { products } from './products.js'
import { amount, money, orderLines, orderTotal } from './order.js'
import OrderForm from './OrderForm.jsx'
import Stepper from './Stepper.jsx'

const telLink = `tel:${farm.phone.replace(/[^+\d]/g, '')}`
const photo = (file) => `${import.meta.env.BASE_URL}photos/${file}`
const flowers = [
  { file: 'flowers-1.jpg', alt: 'Bouquet of pink dahlias, purple hydrangea and ferns in kraft paper' },
  { file: 'flowers-2.jpg', alt: 'Bouquet of magenta dahlias, blue hydrangea and agapanthus in kraft paper' },
  { file: 'flowers-3.jpg', alt: 'Bouquet of white agapanthus, white hydrangea and ferns in kraft paper' },
  { file: 'flowers-4.jpg', alt: 'Bouquet of yellow alstroemeria, blue hydrangea and greenery in kraft paper' },
]
const availabilityText = { available: 'Available', limited: 'Limited stock', out: 'Out of stock' }

function Product({ product, qty, onChange }) {
  const { name, price, unit, availability } = product
  const out = availability === 'out'
  return (
    <li className={`product ${out ? 'is-out' : ''}`}>
      <div className="product-photo">
        <img src={photo(product.photo)} alt={name} width="720" height="540" loading="lazy" />
        <p className="tag">
          <strong>{money(price)}</strong> <span>per {unit}</span>
        </p>
      </div>
      <div className="product-row">
        <div>
          <h3>{name}</h3>
          <p className={`stock stock-${availability}`}>{availabilityText[availability]}</p>
        </div>
        {!out && <Stepper product={product} qty={qty} onChange={onChange} />}
      </div>
    </li>
  )
}

export default function App() {
  const [quantities, setQuantities] = useState({})
  const [sentOrder, setSentOrder] = useState(null)

  const lines = orderLines(products, quantities)
  const total = orderTotal(lines)

  const setQty = (id, qty) => {
    setSentOrder(null)
    setQuantities((q) => ({ ...q, [id]: qty }))
  }
  const handleSent = (order) => {
    setSentOrder(order)
    setQuantities({})
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top">{farm.name}</a>
        <nav aria-label="Main">
          <a className="nav-extra" href="#about">About</a>
          <a href="#vegetables">Vegetables</a>
          <a href="#order">Order</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <img src={photo('hero.jpg')} alt="" width="1920" height="1080" fetchPriority="high" />
          <div className="hero-text">
            <h1>Vegetables from {farm.name}</h1>
            <p>Pick what you need and send us your order. You don’t need an account, and you don’t pay online.</p>
            <a className="button" href="#vegetables">Choose vegetables</a>
          </div>
        </section>

        <section id="about" className="section about">
          <h2>Fresh from our farm, grown naturally</h2>
          <ul className="promises">
            <li>
              <h3>Fresh</h3>
              <p>Our vegetables come straight from our farm, so you get them at their best.</p>
            </li>
            <li>
              <h3>No pesticides</h3>
              <p>We don’t use pesticides or chemical sprays on anything we grow.</p>
            </li>
            <li>
              <h3>Naturally grown</h3>
              <p>Everything is grown the natural way, the way vegetables are meant to be.</p>
            </li>
            <li>
              <h3>Handpicked flowers</h3>
              <p>We sell handpicked flowers too. Ask us what’s in bloom at the market or when you collect.</p>
            </li>
          </ul>
        </section>

        <section id="vegetables" className="section">
          <h2>Today’s vegetables</h2>
          <ul className="products">
            {products.map((p) => (
              <Product key={p.id} product={p} qty={quantities[p.id] || 0} onChange={(q) => setQty(p.id, q)} />
            ))}
          </ul>
        </section>

        <section id="flowers" className="section flowers">
          <h2>Handpicked flowers</h2>
          <p className="flowers-intro">
            We also sell flowers, picked by hand. These are a few of our bouquets. What we have changes with the
            season, so ask us what’s in bloom at the market, when you collect, or by phone.
          </p>
          <ul className="flower-grid">
            {flowers.map((f) => (
              <li key={f.file}>
                <img src={photo(f.file)} alt={f.alt} width="600" height="800" loading="lazy" />
              </li>
            ))}
          </ul>
          <p className="flowers-note">Sample bouquets. Flowers aren’t on the order form, so call {farm.phone} to ask.</p>
        </section>

        <section id="order" className="order-section">
          <div className="section">
            <OrderForm lines={lines} total={total} setQty={setQty} sentOrder={sentOrder} onSent={handleSent} />
          </div>
        </section>
        <section id="visit" className="section visit">
          <h2>Come and see us</h2>
          <div className="visit-grid">
            <div>
              <h3>Pukekohe Farmers Market</h3>
              <p>
                You can find our stall at Pukekohe Farmers Market every Saturday morning, in the Massey Avenue /
                Roulston Street area. We’re there from 7:00 am to midday.
              </p>
            </div>
            <div>
              <h3>Collect your order</h3>
              <p>Collect from Pukekohe or Manurewa, Friday to Sunday:</p>
              <dl className="times">
                <div><dt>Friday</dt><dd>5:00 pm to 8:00 pm</dd></div>
                <div><dt>Saturday</dt><dd>12:30 pm to 8:00 pm</dd></div>
                <div><dt>Sunday</dt><dd>10:00 am to 3:00 pm</dd></div>
              </dl>
              <p>Tell us which place suits you in the notes when you order.</p>
            </div>
            <div>
              <h3>Visit our farm</h3>
              <p>
                Would you rather come to the farm? Call us on <a href={telLink}>{farm.phone}</a> and we’ll arrange a time.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div className="section">
          <h2>Contact</h2>
          <p>Have a question, or would rather order by phone? Get in touch.</p>
          <dl>
            <div>
              <dt>Phone</dt>
              <dd><a href={telLink}>{farm.phone}</a></dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd><a href={`mailto:${farm.email}`}>{farm.email}</a></dd>
            </div>
            <div>
              <dt>Best time to reach us</dt>
              <dd>{farm.contactHours}</dd>
            </div>
          </dl>
          <p className="copyright">© {new Date().getFullYear()} {farm.name}</p>
        </div>
      </footer>

      {lines.length > 0 && (
        <a className="order-bar" href="#order">
          <span>{lines.length === 1 ? `${lines[0].name}, ${amount(lines[0].qty, lines[0].unit)}` : `${lines.length} vegetables`}</span>
          <strong>{money(total)}</strong>
          <span className="order-bar-action">Review order</span>
        </a>
      )}
    </>
  )
}
