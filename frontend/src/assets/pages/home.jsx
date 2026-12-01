import { ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services, formatPrice } from './serviceData'
import pinkRoomImage from './images/pink room.png'
import pinkBeautyImage from './images/pink.png'

const image = pinkRoomImage

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-image" style={{ backgroundImage: `url("${image}")` }} />
        <div className="hero-glow" />
        <div className="hero-content">
          <div className="hero-copy">
            <div className="eyebrow">A beauty ritual, reimagined</div>
            <h1 className="display-title">Your time.<br /><em>Your kind of beautiful.</em></h1>
            <p className="lead">
              Considered care, expert hands, and an unhurried moment to feel like yourself —
              only a little more luminous.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/booking">Book your visit <ArrowUpRight size={16} /></Link>
              <Link className="button button-outline" to="/services">Explore treatments <ArrowRight size={15} /></Link>
            </div>
            <div className="hero-note"><BadgeCheck size={16} /> Personalised care, always. Your first visit starts here.</div>
          </div>
        </div>
        <div className="hero-index">01 — LUXE BEAUTY STUDIO</div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">A little time for you</div>
            <h2 className="section-title">The treatments you come back for.</h2>
            <p className="lead">Thoughtfully chosen services, tailored to you. Find your next favourite.</p>
          </div>
          <div className="service-grid">
            {services.slice(0, 3).map((service) => (
              <article className="service-card" key={service.id}>
                <img className="service-image" src={service.image} alt={`${service.name} at Luxe Beauty Studio`} loading="lazy" />
                <div className="service-card-body">
                  <div className="service-meta"><span>{service.category}</span><span>{service.duration}</span></div>
                  <h3 className="service-name">{service.name}</h3>
                  <p className="service-description">{service.description}</p>
                  <div className="service-price-row">
                    <span className="service-price">{formatPrice(service.price)}</span>
                    <Link className="text-link" to={`/booking?service=${service.id}`}>Reserve <ArrowUpRight size={14} /></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <Link className="text-link" to="/services">View all treatments <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container split-layout">
          <div className="editorial-image-wrap">
            <img className="editorial-image" src={pinkRoomImage} alt="A calm, light-filled salon space" loading="lazy" />
            <div className="image-caption"><strong>10+</strong><span>Years of thoughtful care</span></div>
          </div>
          <div>
            <div className="eyebrow">A studio with a softer touch</div>
            <h2 className="section-title">Beauty should feel as good as it looks.</h2>
            <p className="lead">
              Luxe is a place to slow down. Our artists pair years of experience with a genuinely
              personal approach — listening first, then creating a look that feels entirely yours.
            </p>
            <div className="feature-list">
              <div className="feature-item">
                <span className="feature-icon"><Sparkles size={17} /></span>
                <div><h3>Made around you</h3><p>Every treatment starts with a conversation, never a one-size-fits-all routine.</p></div>
              </div>
              <div className="feature-item">
                <span className="feature-icon"><BadgeCheck size={17} /></span>
                <div><h3>Care you can trust</h3><p>Thoughtful techniques, considered products, and a team that loves what they do.</p></div>
              </div>
            </div>
            <Link className="button button-outline" to="/about">Get to know us <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="quote-band">
        <div className="quote-stars">★★★★★</div>
        <p className="quote-text">“I walked in needing a trim and left feeling like the most confident version of myself.”</p>
        <div className="quote-author">Amina · Luxe guest</div>
      </section>

      <section className="section">
        <div className="container split-layout">
          <div>
            <div className="eyebrow">Your chair is waiting</div>
            <h2 className="section-title">Make space for a little you-time.</h2>
            <p className="lead">Come as you are. Leave feeling refreshed, restored, and unmistakably yourself.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/booking">Find your appointment <ArrowUpRight size={15} /></Link>
              <Link className="button button-quiet" to="/contact">Ask us anything <ArrowDownRight size={15} /></Link>
            </div>
          </div>
          <img className="editorial-image" src={pinkBeautyImage} alt="A guest enjoying a beauty treatment" loading="lazy" />
        </div>
      </section>
    </>
  )
}

export default Home
