import { useState } from 'react'

const SERVICES = [
  { name: 'Cutting', text: 'Laser, plasma and saw cutting for sheet, plate, tube and bar, with clean edges ready for the next step.' },
  { name: 'Bending', text: 'Press brake forming for brackets, enclosures, frames and panels, held to the tolerances on your drawing.' },
  { name: 'Welding', text: 'MIG and TIG welding in steel, stainless and aluminum, from small assemblies to structural frames.' },
  { name: 'Machining', text: 'Drilling, tapping, milling and turning for parts that need exact holes, threads and mating surfaces.' },
  { name: 'Finishing', text: 'Deburring, grinding, powder coating and paint so parts leave the shop ready to install.' },
]

const MATERIAL = { 'Mild steel': 1, 'Stainless steel': 2.2, 'Aluminum': 1.6 }
const SIZE = { 'Small (under 30 cm)': 14, 'Medium (30-100 cm)': 38, 'Large (over 100 cm)': 95 }
const FINISH = { 'None': 0, 'Paint': 0.12, 'Powder coat': 0.2 }

const FAQ = [
  ['What files can I send?', 'DXF, DWG, STEP and PDF drawings all work. Photos and hand sketches are fine for simple parts.'],
  ['Do you take small orders?', 'Yes. We build single prototypes as well as repeat production runs.'],
  ['How fast can I get a quote?', 'Send the material, size, quantity and deadline and we will reply with a price and lead time.'],
  ['Do you ship internationally?', 'Yes. We export to customers around the world. Use the export inquiry portal with your destination country and shipping terms and we will reply with a quote.'],
  ['Can I pick up my order?', 'Yes. Pick up at 950 South Pickett St in Alexandria, or ask us about delivery.'],
]

function Photo({ src, alt, label }) {
  const [ok, setOk] = useState(true)
  return (
    <figure className="photo">
      {ok
        ? <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)} />
        : <div className="ph">{label}</div>}
    </figure>
  )
}
function Estimator() {
  const [material, setMaterial] = useState('Mild steel')
  const [size, setSize] = useState('Small (under 30 cm)')
  const [thickness, setThickness] = useState(3)
  const [qty, setQty] = useState(10)
  const [finish, setFinish] = useState('None')

  const unit = SIZE[size] * MATERIAL[material] * (1 + thickness / 10) * (1 + FINISH[finish])
  const discount = qty >= 100 ? 0.7 : qty >= 25 ? 0.85 : 1
  const total = unit * qty * discount
  const money = n => '$' + Math.round(n).toLocaleString()

  const mail = 'mailto:info@dukaappbusinesstechnologies.com?subject=' + encodeURIComponent('Quote request') +
    '&body=' + encodeURIComponent(`Material: ${material}\nSize: ${size}\nThickness: ${thickness} mm\nQuantity: ${qty}\nFinish: ${finish}\nEstimate shown: ${money(total * 0.8)} to ${money(total * 1.2)}\n\nProject details:\n`)

  return (
    <div className="estimator">
      <div className="controls">
        <label>Material
          <select value={material} onChange={e => setMaterial(e.target.value)}>{Object.keys(MATERIAL).map(k => <option key={k}>{k}</option>)}</select>
        </label>
        <label>Part size
          <select value={size} onChange={e => setSize(e.target.value)}>{Object.keys(SIZE).map(k => <option key={k}>{k}</option>)}</select>
        </label>
        <label>Thickness: {thickness} mm
          <input type="range" min="1" max="12" value={thickness} onChange={e => setThickness(+e.target.value)} />
        </label>
        <label>Quantity: {qty}
          <input type="range" min="1" max="200" value={qty} onChange={e => setQty(+e.target.value)} />
        </label>
        <label>Finish
          <select value={finish} onChange={e => setFinish(e.target.value)}>{Object.keys(FINISH).map(k => <option key={k}>{k}</option>)}</select>
        </label>
      </div>
      <div className="result">
        <p className="small">Estimated price range</p>
        <p className="price">{money(total * 0.8)} to {money(total * 1.2)}</p>
        <p className="small">About {money(unit * discount)} per part. This is a rough guide. We confirm the final price after reviewing your drawings.</p>
        <a className="btn" href={mail}>Send this to us for a firm quote</a>
      </div>
    </div>
  )
}

const INCOTERMS = ['EXW (you collect from our shop)', 'FOB (we load onto your vessel or aircraft)', 'CIF (we arrange freight and insurance)', 'DAP (we deliver to your address)', 'Not sure, please advise']
const SHIPMODE = ['Sea freight', 'Air freight', 'Courier', 'Not sure, please advise']

function ExportPortal() {
  const [ref, setRef] = useState('')

  function submit(e) {
    e.preventDefault()
    const f = new FormData(e.target)
    const id = 'EXP-' + Date.now().toString(36).toUpperCase()
    const rows = [
      ['Reference', id], ['Company', f.get('company')], ['Contact name', f.get('name')], ['Email', f.get('email')],
      ['Phone / WhatsApp', f.get('phone')], ['Destination country', f.get('country')], ['Destination port or city', f.get('port')],
      ['Products needed', f.get('product')], ['Quantity', f.get('qty')], ['Shipping terms', f.get('terms')],
      ['Shipping method', f.get('mode')], ['Needed by', f.get('date')],
    ]
    const body = rows.map(r => r[0] + ': ' + r[1]).join('\n') + '\n\nDetails:\n' + f.get('details')
    window.location.href = 'mailto:info@dukaappbusinesstechnologies.com?subject=' + encodeURIComponent('Export inquiry ' + id + ' - ' + f.get('country')) + '&body=' + encodeURIComponent(body)
    setRef(id)
  }

  return (
    <form onSubmit={submit} className="export-form">
      <h3>Export inquiry portal</h3>
      <div className="frow">
        <label>Company<input name="company" required autoComplete="organization" /></label>
        <label>Contact name<input name="name" required autoComplete="name" /></label>
      </div>
      <div className="frow">
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Phone or WhatsApp<input name="phone" type="tel" autoComplete="tel" /></label>
      </div>
      <div className="frow">
        <label>Destination country<input name="country" required /></label>
        <label>Destination port or city<input name="port" /></label>
      </div>
      <div className="frow">
        <label>Products needed<input name="product" required placeholder="e.g. steel brackets, frames" /></label>
        <label>Quantity<input name="qty" required placeholder="e.g. 500 pieces" /></label>
      </div>
      <div className="frow">
        <label>Shipping terms<select name="terms">{INCOTERMS.map(k => <option key={k}>{k}</option>)}</select></label>
        <label>Shipping method<select name="mode">{SHIPMODE.map(k => <option key={k}>{k}</option>)}</select></label>
      </div>
      <label>Needed by<input name="date" type="date" /></label>
      <label>Specifications and notes<textarea name="details" required placeholder="Materials, sizes, finish, drawings you will send, certifications you need" /></label>
      <button className="btn" type="submit">Send export inquiry</button>
      {ref && <p className="ok">Your email app should now be open. Press send to finish. Your reference number is <strong>{ref}</strong>. Attach any drawings to that email.</p>}
    </form>
  )
}
export default function App() {
  const [tab, setTab] = useState(0)
  const [sent, setSent] = useState(false)

  function submit(e) {
    e.preventDefault()
    const f = new FormData(e.target)
    const body = `Name: ${f.get('name')}\nEmail: ${f.get('email')}\nPhone: ${f.get('phone')}\n\n${f.get('details')}`
    window.location.href = 'mailto:info@dukaappbusinesstechnologies.com?subject=' + encodeURIComponent('Quote request') + '&body=' + encodeURIComponent(body)
    setSent(true)
  }

  return (
    <>
      <header>
        <div className="wrap nav">
          <a href="#top" className="brand"><span className="mark">D</span>Dukaapp</a>
          <nav><a href="#services">Services</a><a href="#quote">Instant quote</a><a href="#export">Export</a><a href="#faq">FAQ</a><a href="#visit">Visit us</a><a href="#contact">Contact</a></nav>
          <a className="btn sm" href="#contact">Request a quote</a>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap hero-grid"><div className="hero-text">
          <p className="pill">Exporting worldwide</p><h1>Precision metal parts, built in Alexandria.</h1>
          <p className="lead">Dukaapp Business Technologies cuts, bends, welds and finishes custom metal parts for builders, engineers and manufacturers across Northern Virginia and the DC region, and ships export orders around the world.</p>
          <div className="row">
            <a className="btn" href="#quote">Get an instant estimate</a><a className="btn ghost" href="#export">Export inquiries</a>
            <a className="btn ghost" href="tel:+16177771363">Call 617-777-1363</a>
          </div>
        </div><Photo src="/images/main.jpeg" alt="Dukaapp metal fabrication work" label="Main photo" /></section>

        <section className="wrap gallery-sec">
          <h2>Made in our shop</h2>
          <div className="gallery">
            <Photo src="/images/cutting.jpeg" alt="Laser cutting sheet metal" label="Cutting" />
            <Photo src="/images/welding.jpeg" alt="Welder joining steel parts" label="Welding" />
            <Photo src="/images/bending.jpeg" alt="Press brake bending a steel panel" label="Bending" />
            <Photo src="/images/finishing.jpeg" alt="Finished powder coated metal parts" label="Finishing" />
          </div>
        </section>

        <section id="services" className="alt">
          <div className="wrap">
            <h2>What we do</h2>
            <div className="tabs" role="tablist">
              {SERVICES.map((s, i) => <button key={s.name} role="tab" aria-selected={tab === i} className={tab === i ? 'on' : ''} onClick={() => setTab(i)}>{s.name}</button>)}
            </div>
            <div className="tabpanel"><h3>{SERVICES[tab].name}</h3><p>{SERVICES[tab].text}</p></div>
          </div>
        </section>

        <section id="export" className="export">
          <div className="wrap split">
            <div>
              <h2>We export worldwide</h2>
              <p className="lead">Buying from outside the United States? We build and ship metal parts to customers around the world, and handle export orders from first inquiry to the shipping dock.</p>
              <ul className="points">
                <li>Export-ready packing for sea, air and courier shipments</li>
                <li>Commercial invoice and packing list prepared with every order</li>
                <li>Choose your shipping terms, from pickup at our shop to delivery at your door</li>
                <li>Prototype samples first, then repeat production runs</li>
              </ul>
              <p className="small-note">Fill in the export inquiry portal and we will reply with a quote, lead time and shipping options.</p>
            </div>
            <ExportPortal />
          </div>
        </section>

        <section id="quote" className="wrap">
          <h2>Instant quote estimator</h2>
          <p className="lead">Adjust the options to see a ballpark price for your part.</p>
          <Estimator />
        </section>

        <section id="faq" className="alt">
          <div className="wrap narrow">
            <h2>Questions</h2>
            {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>

        <section id="visit" className="wrap">
          <h2>Visit our shop</h2>
          <p className="lead">950 South Pickett St, Alexandria, VA 22304. Call 617-777-1363 before you come so we can have your order ready.</p>
          <div className="visit">
            <div className="map">
              <iframe title="Map showing Dukaapp Business Technologies at 950 South Pickett St, Alexandria VA" src="https://www.google.com/maps?q=950+S+Pickett+St,+Alexandria,+VA+22304&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <div className="shots">
              <Photo src="/images/shop-front.png" alt="Front of the Dukaapp shop building" label="Shop front" />
              <Photo src="/images/shop-inside.jpg" alt="Inside the Dukaapp workshop" label="Inside the shop" />
              <a className="btn" href="https://www.google.com/maps/dir/?api=1&destination=950+S+Pickett+St,+Alexandria,+VA+22304" target="_blank" rel="noreferrer">Get directions</a>
            </div>
          </div>
        </section>

        <section id="contact" className="dark">
          <div className="wrap split">
            <div>
              <h2>Tell us what you need made</h2>
              <p className="lead">950 South Pickett St<br />Alexandria, VA 22304</p>
              <p><a href="tel:+16177771363">617-777-1363</a><br /><a href="mailto:info@dukaappbusinesstechnologies.com">info@dukaappbusinesstechnologies.com</a></p>
            </div>
            <form onSubmit={submit}>
              <label>Name<input name="name" required /></label>
              <label>Email<input name="email" type="email" required /></label>
              <label>Phone<input name="phone" type="tel" /></label>
              <label>Project details<textarea name="details" required placeholder="Material, size, quantity, deadline" /></label>
              <button className="btn" type="submit">Send quote request</button>
              {sent && <p className="ok">Your email app should now be open. Press send to finish.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer><div className="wrap">&copy; {new Date().getFullYear()} Dukaapp Business Technologies. 950 South Pickett St, Alexandria, VA 22304.</div></footer>
    </>
  )
}






