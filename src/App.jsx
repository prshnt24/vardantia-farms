import { useEffect, useRef, useState } from 'react'
import { farm } from './config.js'
import { products } from './products.js'
import { amount, money, orderLines, orderTotal, whatsappLink } from './order.js'
import OrderForm from './OrderForm.jsx'
import Stepper from './Stepper.jsx'

const telLink = `tel:${farm.phone.replace(/[^+\d]/g, '')}`
const photo = (file) => `${import.meta.env.BASE_URL}photos/${file}`
const availabilityText = { available: 'Available', limited: 'Limited stock', out: 'Out of stock' }

function Lightbox({ product, onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    dialog.current.showModal()
  }, [])
  return (
    <dialog
      ref={dialog}
      className="lightbox"
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
    >
      <div className="lightbox-body">
        <img src={photo(product.large)} alt={product.name} />
        <p>
          {product.name}, <strong>{money(product.price)}</strong> per {product.unit}
        </p>
        <button type="button" className="lightbox-close" onClick={() => dialog.current.close()} aria-label="Close photo">
          ×
        </button>
      </div>
    </dialog>
  )
}

function Product({ product, qty, onChange, onZoom }) {
  const { name, price, unit, availability } = product
  const out = availability === 'out'
  return (
    <li className={`product ${out ? 'is-out' : ''}`}>
      <div className="product-photo">
        {product.large ? (
          <button type="button" className="photo-button" onClick={() => onZoom(product)} aria-label={`View a larger photo of ${name}`}>
            <img src={photo(product.photo)} alt="" width="720" height={product.group ? 900 : 540} loading="lazy" />
            <span className="zoom-chip" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="10.5" cy="10.5" r="6" />
                <path d="M15 15l5 5M10.5 8v5M8 10.5h5" />
              </svg>
            </span>
          </button>
        ) : (
          <img src={photo(product.photo)} alt={name} width="720" height={product.group ? 900 : 540} loading="lazy" />
        )}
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
  const [zoomed, setZoomed] = useState(null)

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
          <a href="#vegetables">Produce</a>
          <a href="#order">Order</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <img src={photo('hero.jpg')} alt="" width="1920" height="1080" fetchPriority="high" />
          <div className="hero-text">
            <h1>Fresh produce from {farm.name}</h1>
            <p>Fresh, naturally grown produce with no sprays or pesticides. Pick what you need and send us your order. No account, and no online payment.</p>
            <a className="button" href="#vegetables">Choose produce</a>
          </div>
        </section>

        <section id="about" className="section about">
          <h2>About us</h2>
          <div className="about-text">
            <p className="lede">
              At Verdantia Farms, we are a family-run farm passionate about growing, harvesting and supplying fresh
              produce straight from our farm to your table.
            </p>
            <p>
              Our vegetables are grown with care, without sprays or pesticides, bringing you fresh, wholesome goodness.
              From radishes, spinach, pak choi and coriander to a variety of seasonal vegetables, we have plenty to
              offer.
            </p>
            <p>
              We also offer farm-fresh eggs from our own chickens and beautiful flower bouquets, handpicked from our
              farmhouse garden.
            </p>
            <p>
              As growers and suppliers, we take pride in sharing the goodness of our farm with freshness, care and a
              personal touch.
            </p>
            <p>
              Visit us at Pukekohe Farmers Market every Saturday from 7:00 am to 12:00 pm, or contact us to arrange
              collection from Manurewa.
            </p>
            <p>Thank you for supporting our little family farm and being part of our journey.</p>
          </div>
        </section>

        <section id="vegetables" className="section">
          <h2>Fresh produce</h2>
          <ul className="products">
            {products.filter((p) => !p.group).map((p) => (
              <Product key={p.id} product={p} qty={quantities[p.id] || 0} onChange={(q) => setQty(p.id, q)} onZoom={setZoomed} />
            ))}
          </ul>
        </section>

        <section id="flowers" className="section flowers">
          <h2>Handpicked flowers</h2>
          <p className="flowers-intro">
            We also sell flowers, picked by hand, for {money(products.find((p) => p.group === 'flowers').price)} a bouquet. What we have changes with the season, so
            ask us what’s in bloom at the market, when you collect, or by phone.
          </p>
          <ul className="products">
            {products.filter((p) => p.group === 'flowers').map((p) => (
              <Product key={p.id} product={p} qty={quantities[p.id] || 0} onChange={(q) => setQty(p.id, q)} onZoom={setZoomed} />
            ))}
          </ul>
        </section>

        {products.some((p) => p.group === 'gifts') && (
          <section id="gifts" className="section flowers">
            <h2>Floral gift bottles</h2>
            <p className="flowers-intro">A little bottle filled with fresh, handpicked flowers, ready to give as a gift.</p>
            <ul className="products">
              {products.filter((p) => p.group === 'gifts').map((p) => (
                <Product key={p.id} product={p} qty={quantities[p.id] || 0} onChange={(q) => setQty(p.id, q)} onZoom={setZoomed} />
              ))}
            </ul>
          </section>
        )}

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
              <dt>WhatsApp</dt>
              <dd><a href={whatsappLink()} target="_blank" rel="noreferrer">Message us</a></dd>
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

      {zoomed && <Lightbox product={zoomed} onClose={() => setZoomed(null)} />}

      {lines.length > 0 && (
        <a className="order-bar" href="#order">
          <span>{lines.length === 1 ? `${lines[0].name}, ${amount(lines[0].qty, lines[0].unit)}` : `${lines.length} items`}</span>
          <strong>{money(total)}</strong>
          <span className="order-bar-action">Review order</span>
        </a>
      )}
      <a
        className={`wa-float ${lines.length > 0 ? 'is-lifted' : ''}`}
        href={whatsappLink(`Hi ${farm.name}, I have a question.`)}
        target="_blank"
        rel="noreferrer"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="currentColor">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 1.8a8.2 8.2 0 1 1-4.2 15.3l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 0 1 12 3.8Zm-3 4.1c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4l-.5-.3-1.9-.9c-.3-.1-.5-.1-.7.1l-.9 1.1c-.2.2-.3.2-.6.1-.3-.2-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5H9Z" />
        </svg>
        <span>WhatsApp us</span>
      </a>
    </>
  )
}
