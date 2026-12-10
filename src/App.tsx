import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X, Sparkles, Scissors, Hand, Flower2, Heart, Clock3, MapPin, Phone, Instagram, Facebook, ChevronRight, Check, MessageCircle, Camera, Star } from 'lucide-react'
import { salon, whatsappUrl } from './config'

const categories = [
  { title: 'Hair Services', icon: Scissors, note: 'A fresh cut, a beautiful finish.', items: ['Haircut', 'Root Color', 'Moroccan Hair Treatment', 'Hair Spa', 'Blow Dry', 'Hair Tonic'] },
  { title: 'Nail Services', icon: Hand, note: 'Little details, beautifully done.', items: ['Manicure', 'Pedicure', 'Gel Removal', 'Foot Spa', 'Foot Mask'] },
  { title: 'Waxing', icon: Flower2, note: 'Smooth, comfortable care.', items: ['Brazilian Waxing', 'Half Arms', 'Full Arms', 'Half Legs', 'Full Legs', 'Underarms', 'Full Face Waxing', 'Face Waxing with Eyebrows'] },
  { title: 'Beauty Services', icon: Sparkles, note: 'Your glow, thoughtfully cared for.', items: ['Eyebrow Threading', 'Eyebrow Color', 'Whitening', 'Bleaching', 'Face Scrub', 'Face Mask'] },
  { title: 'Massage', icon: Heart, note: 'Take a moment just for you.', items: ['Head Massage', 'Foot Massage', 'Hand Massage', 'Shoulder Massage'] },
  { title: 'Additional Services', icon: Star, note: 'A little extra care.', items: ['Hand Paraffin', 'Foot Paraffin', 'Dandruff Treatment'] },
]
const photos = [
  { src: '/images/salon-interior.webp', alt: 'J&C Beauty Salon interior', caption: 'A calm, welcoming space' },
  { src: '/images/hair-red.webp', alt: 'Red-toned hair styling', caption: 'Colour & styling' },
  { src: '/images/hair-updo.webp', alt: 'Elegant dark hair updo', caption: 'Special occasion hair' },
  { src: '/images/manicure.webp', alt: 'Pink manicure with nail art', caption: 'Nail care & detail' },
]
const nav = ['Home', 'About', 'Services', 'Offers', 'Gallery', 'Contact']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [offerOpen, setOfferOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
  useEffect(() => {
    document.body.style.overflow = lightbox === null ? '' : 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setLightbox(null) }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [lightbox])
  const go = (id: string) => { setMenuOpen(false); document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' }) }
  const ask = (category?: string) => whatsappUrl(category ? `Hello! I would like to enquire about ${category} at ${salon.name}. Please share the available services and timings.` : undefined)
  return <div className="site-shell">
    <div className="topline"><span>YOUR MOMENT OF BEAUTY & CALM</span><span className="top-contact">Abu Dhabi, UAE <i>✦</i> Appointments on WhatsApp</span></div>
    <header className="header">
      <a className="brand" href="#home" onClick={e => {e.preventDefault(); go('Home')}}><span className="brand-mark">J<span>&</span>C</span><span className="brand-copy"><b>{salon.name}</b><small>BEAUTY SALON</small></span></a>
      <nav className="desktop-nav">{nav.map(n => <button key={n} onClick={() => go(n)}>{n}</button>)}</nav>
      <a className="header-cta" href={whatsappUrl()} target="_blank" rel="noreferrer">Book an appointment <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    {menuOpen && <div className="mobile-menu">{nav.map(n => <button key={n} onClick={() => go(n)}>{n}<ChevronRight size={16}/></button>)}<a href={whatsappUrl()} target="_blank" rel="noreferrer">Book on WhatsApp</a></div>}
    <main>
      <section id="home" className="hero">
        <div className="hero-photo"></div><div className="hero-shade"></div>
        <div className="hero-content">
          <div className="eyebrow light"><span></span> A BEAUTY EXPERIENCE TO TREASURE</div>
          <h1>Relax. Pamper.<br/><em>Refresh.</em></h1>
          <p>Your beauty, our passion. Discover professional beauty treatments designed to make you feel confident, refreshed and beautiful.</p>
          <div className="hero-actions"><a className="btn gold" href={whatsappUrl()} target="_blank" rel="noreferrer">Book an Appointment <ArrowUpRight size={17}/></a><button className="btn outline" onClick={() => go('Services')}>Explore Our Services</button></div>
          <div className="hero-foot"><span><Sparkles size={16}/> BEAUTY • CARE • CONFIDENCE</span><span>01 / YOUR BEAUTY DESTINATION</span></div>
        </div>
        <div className="hero-stamp"><span>J&C</span><small>BEAUTY<br/>SALON</small><i>✦</i></div>
      </section>
      <section className="intro section-wrap" id="about">
        <div className="intro-image"><img src="/images/salon-interior.webp" alt="The welcoming J&C Beauty Salon interior"/><div className="image-note"><span>YOUR SPACE TO UNWIND</span><b>Beauty begins<br/>with a little time<br/>for yourself.</b></div></div>
        <div className="intro-copy"><div className="eyebrow"><span></span> WELCOME TO J&C</div><h2>Where beauty meets <em>relaxation.</em></h2><p>Welcome to our beauty salon, where beauty meets relaxation. We offer a range of beauty and personal care services in a comfortable and welcoming environment. Our goal is to help every client look and feel their best.</p><p className="muted">From a fresh hairstyle to the finishing touch of a manicure, take a moment to feel cared for.</p><a className="text-link" href={whatsappUrl()} target="_blank" rel="noreferrer">Come and say hello <ArrowUpRight size={16}/></a><div className="signature">Relax. Pamper. Refresh.</div></div>
      </section>
      <section className="services-section" id="services"><div className="section-wrap"><div className="section-heading"><div><div className="eyebrow"><span></span> THE J&C EXPERIENCE</div><h2>Care for every <em>you.</em></h2></div><p>Explore our range of salon services, thoughtfully brought together for your beauty and wellbeing.</p></div>
        <div className="service-grid">{categories.map((cat, i) => {const Icon = cat.icon; return <article className="service-card" key={cat.title}><div className="service-top"><span className="service-icon"><Icon size={21}/></span><span className="service-num">0{i+1}</span></div><h3>{cat.title}</h3><p>{cat.note}</p><ul>{cat.items.map(item => <li key={item}><span>{item}</span><Check size={13}/></li>)}</ul><a href={ask(cat.title)} target="_blank" rel="noreferrer" className="service-link">Enquire on WhatsApp <ArrowUpRight size={15}/></a></article>})}</div>
        <p className="service-disclaimer">Service availability and treatment details can be confirmed directly with the salon. Individual service prices are not listed here.</p>
      </div></section>
      <section id="offers" className="offer-section"><div className="offer-wrap"><div className="offer-copy"><div className="eyebrow light"><span></span> A LITTLE SOMETHING SPECIAL</div><p className="offer-kicker">DECEMBER SPECIAL PROMOTION</p><h2>10 Services<br/><em>for AED 89.99</em></h2><div className="offer-valid"><Clock3 size={16}/> 1 December – 31 December 2026</div><p className="offer-desc">Make time for yourself this December. Ask our team about the salon's special seasonal package and included treatments.</p><button className="btn cream" onClick={() => setOfferOpen(!offerOpen)}>{offerOpen ? 'Hide offer details' : 'View Offer Details'} <ArrowUpRight size={16}/></button><a className="offer-wa" href={whatsappUrl('Hello! I would like to claim the December promotion: 10 Services for AED 89.99. Please confirm the included services and availability.')} target="_blank" rel="noreferrer">Claim Your Offer – Book Now</a></div><button className="poster-frame" onClick={() => setLightbox(4)} aria-label="Enlarge December promotion poster"><img src="/images/december-promotion.webp" alt="December promotion poster: 10 services for AED 89.99, effective 1–31 December 2026"/><span><Camera size={14}/> View original poster</span></button></div>
        {offerOpen && <div className="offer-details"><div><b>Hair & beauty</b><p>Root color (7), haircut (3), Moroccan with whitening (4), blow dry (3), eyebrow color (3), dandruff treatment (3), eyebrow threading, hair spa and hair tonic.</p></div><div><b>Nails, waxing & care</b><p>Manicure, pedicure, gel removal (2), foot spa, foot mask, paraffin care, waxing options including Brazilian (4), and 10-minute head, foot, hand or shoulder massage.</p></div><small>Offer wording and quantities are transcribed from the supplied poster. Please confirm package eligibility and exact inclusions with the salon before booking.</small></div>}
      </section>
      <section className="gallery-section section-wrap" id="gallery"><div className="section-heading"><div><div className="eyebrow"><span></span> A GLIMPSE INSIDE</div><h2>Moments of <em>beauty.</em></h2></div><p>A look at our space and some of the beauty work shared by the salon.</p></div><div className="gallery-grid">{photos.map((photo, i) => <button className={`gallery-item gallery-${i+1}`} key={photo.src} onClick={() => setLightbox(i)}><img src={photo.src} alt={photo.alt}/><span className="gallery-caption">{photo.caption}<ArrowUpRight size={15}/></span></button>)}</div><div className="poster-gallery"><button onClick={() => setLightbox(4)}><img src="/images/december-promotion.webp" alt="J&C December promotion poster"/><span>December promotion poster <ArrowUpRight size={14}/></span></button></div></section>
      <section className="quote-band"><span>✦</span><p>Take a breath. Take your time.<br/><em>You deserve to feel beautiful.</em></p><span>✦</span></section>
      <section className="contact-section" id="contact"><div className="section-wrap"><div className="section-heading"><div><div className="eyebrow"><span></span> WE WOULD LOVE TO SEE YOU</div><h2>Let's make time for <em>you.</em></h2></div><p>Have a question or ready to book? Get in touch with our team.</p></div>
        <div className="contact-grid"><div className="contact-card"><div className="contact-icon"><MessageCircle/></div><h3>Appointments & enquiries</h3><p>For bookings, service details and availability, message us on WhatsApp.</p><a className="btn dark" href={whatsappUrl()} target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowUpRight size={16}/></a><small>{salon.whatsappDisplay}</small></div>
        <div className="contact-card"><div className="contact-icon"><MapPin/></div><h3>Find the salon</h3><p className="contact-address">{salon.address}</p><span className="confirm-label">Address awaiting owner confirmation</span><a className="text-link" href="https://www.google.com/maps/search/?api=1&query=JE+Beauty+Salon+LLC+SPC+Al+Muwaiji+Abu+Dhabi" target="_blank" rel="noreferrer">Search on Google Maps <ArrowUpRight size={15}/></a></div>
        <div className="contact-card"><div className="contact-icon"><Clock3/></div><h3>Opening hours</h3>{salon.hours.map(h => <div className="hours-row" key={h.days}><span>{h.days}</span><b>{h.time}</b></div>)}<span className="confirm-label">Draft hours — confirm with owner</span></div></div>
        <div className="contact-note"><b>Owner confirmation required before publishing</b><p>The supplied Google Maps listing and promotional poster show different business names, addresses and phone numbers. This website currently uses editable draft settings. Please confirm the correct location and contact numbers before making the site public.</p><div className="note-numbers"><span><Phone size={14}/> Maps phone draft: {salon.phone}</span><span><Phone size={14}/> Facebook appointment draft: {salon.appointmentPhone}</span><span><MapPin size={14}/> Poster address: {salon.posterAddress}</span></div></div>
      </div></section>
    </main>
    <footer className="footer"><div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark">J<span>&</span>C</span><span className="brand-copy"><b>{salon.name}</b><small>BEAUTY SALON</small></span></a><p>{salon.tagline}<br/>A little time for you.</p><div className="footer-nav">{nav.map(n => <button key={n} onClick={() => go(n)}>{n}</button>)}</div><div className="socials"><a href={salon.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a>{salon.facebook ? <a href={salon.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook/></a> : <span title="Add verified Facebook URL in config"><Facebook/></span>}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {salon.name}. All rights reserved.</span><span>Made for your moment of beauty <i>✦</i></span></div></footer>
    <a className="floating-wa" href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Book on WhatsApp"><MessageCircle size={21}/><span>Book on WhatsApp</span></a>
    {lightbox !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image viewer" onClick={() => setLightbox(null)}><button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close image"><X/></button><img src={lightbox === 4 ? '/images/december-promotion.webp' : photos[lightbox].src} alt={lightbox === 4 ? 'December promotion poster' : photos[lightbox].alt} onClick={e => e.stopPropagation()}/><span>{lightbox === 4 ? 'December promotion poster' : photos[lightbox].caption}</span></div>}
  </div>
}
export default App
