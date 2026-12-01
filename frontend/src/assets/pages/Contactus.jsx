import { useState } from 'react'
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from 'lucide-react'
import pinkRoomImage from './images/pink room.png'

function Contact() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name')).trim()
    const email = String(form.get('email')).trim()
    const note = String(form.get('message')).trim()
    const subject = encodeURIComponent(`A note from ${name}`)
    const body = encodeURIComponent(`${note}\n\nFrom: ${name}\nEmail: ${email}`)
    window.location.href = `mailto:hello@luxesalon.com?subject=${subject}&body=${body}`
    setMessage('Your email app should open with your message. Send it there and our team will be in touch.')
    event.currentTarget.reset()
  }

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-image" style={{ backgroundImage: `url("${pinkRoomImage}")` }} />
        <div className="container page-hero-content">
          <div className="eyebrow">We’re happy to help</div>
          <h1 className="display-title">Let’s talk beauty.</h1>
          <p>Questions, a special request, or just want to say hello? We’re listening.</p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-layout">
          <div>
            <div className="eyebrow">Come say hello</div>
            <h2 className="section-title">Find your way to us.</h2>
            <p className="lead">Our team is here to make your visit easy from the very first hello.</p>
            <div className="contact-card"><MapPin className="contact-card-icon" size={18} /><div><h3>Visit the studio</h3><a href="https://maps.google.com/?q=Mogadishu+Somalia" target="_blank" rel="noreferrer">Mogadishu, Somalia</a></div></div>
            <div className="contact-card"><Phone className="contact-card-icon" size={18} /><div><h3>Give us a call</h3><a href="tel:+252612345678">+252 61 234 5678</a></div></div>
            <div className="contact-card"><Mail className="contact-card-icon" size={18} /><div><h3>Drop us a note</h3><a href="mailto:hello@luxesalon.com">hello@luxesalon.com</a></div></div>
            <div className="contact-card"><Clock3 className="contact-card-icon" size={18} /><div><h3>Studio hours</h3><p>Monday – Saturday, 9am–8pm<br />Sunday, 10am–6pm</p></div></div>
          </div>
          <form className="form-card" onSubmit={handleSubmit}>
            <div className="eyebrow">Send us a message</div>
            <h2 className="service-name" style={{ marginBottom: 22 }}>How can we help?</h2>
            <div className="form-grid">
              <div className="form-field"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" placeholder="First and last name" required /></div>
              <div className="form-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></div>
              <div className="form-field full"><label htmlFor="contact-message">Your message</label><textarea id="contact-message" name="message" placeholder="Tell us what’s on your mind..." required /></div>
              <div className="form-field full">
                <button className="button button-primary" type="submit">Prepare email <ArrowUpRight size={15} /></button>
                <p className="form-note">Your email app will open to send your message. Nothing is submitted to a server from this preview.</p>
                {message && <p className="form-message" role="status">{message}</p>}
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}

export default Contact
