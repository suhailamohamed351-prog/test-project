import { ArrowRight, Heart, Leaf, Sparkles, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import pinkRoomImage from './images/pink room.png'
import salonDetailImage from './images/salon-detail.jpg'

function About() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-image" style={{ backgroundImage: `url("${pinkRoomImage}")` }} />
        <div className="container page-hero-content">
          <div className="eyebrow">The people behind the feeling</div>
          <h1 className="display-title">A little more about us.</h1>
          <p>We believe a great salon visit is about more than the mirror. It is the way you feel when you leave.</p>
        </div>
      </section>
      <section className="section">
        <div className="container split-layout">
          <div>
            <div className="eyebrow">Our story</div>
            <h2 className="section-title">A thoughtful kind of beauty.</h2>
            <p className="lead">
              Luxe began with a simple idea: beauty should never feel like another thing on your
              to-do list. We built a studio where expert care meets a genuinely warm welcome —
              somewhere you can exhale, feel heard, and leave feeling more like yourself.
            </p>
            <p className="lead">
              Today, our team brings together a shared love of craft and a belief that the best
              results come from taking the time to understand the person in the chair.
            </p>
            <Link className="button button-primary" to="/booking">Meet us in the studio <ArrowRight size={15} /></Link>
          </div>
          <div className="editorial-image-wrap">
            <img className="editorial-image" src={salonDetailImage} alt="The welcoming Luxe Beauty Studio interior" />
            <div className="image-caption"><strong>Since 2014</strong><span>Beauty, with intention</span></div>
          </div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="container">
          <div className="section-heading center">
            <div className="eyebrow">What we believe</div>
            <h2 className="section-title">The details make the difference.</h2>
          </div>
          <div className="service-grid">
            {[
              [Heart, 'A warm welcome', 'Come exactly as you are. We make room for real conversations and a little breathing space.'],
              [Sparkles, 'Thoughtful craft', 'Great work is personal. We listen, collaborate, and take pride in the details.'],
              [Leaf, 'Considered care', 'We choose our products and practices with care — for you, your skin, and your hair.'],
            ].map(([Icon, title, copy]) => (
              <article className="service-card" key={title}>
                <div className="service-card-body">
                  <span className="feature-icon"><Icon size={18} /></span>
                  <h3 className="service-name">{title}</h3>
                  <p className="service-description">{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="quote-band">
        <UsersRound size={22} className="accent" />
        <p className="quote-text">A small studio with a big heart — built around the belief that feeling good is always in style.</p>
        <div className="quote-author">The Luxe team</div>
      </section>
    </>
  )
}

export default About
