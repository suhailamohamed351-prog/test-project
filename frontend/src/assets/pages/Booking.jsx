import { useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2 } from 'lucide-react'
import { services } from './serviceData'
import makeupImage from './images/makeup.jpg'

const STORAGE_KEY = 'luxe-appointments'
const slots = ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00']

function Booking() {
  const [searchParams] = useSearchParams()
  const chosenService = searchParams.get('service')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [minimumDate] = useState(() => {
    const today = new Date()
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset())
    return today.toISOString().slice(0, 10)
  })

  function handleSubmit(event) {
    event.preventDefault()
    setError('')
    const form = new FormData(event.currentTarget)
    const service = services.find((item) => item.id === form.get('service'))
    if (!service) {
      setError('Choose a treatment before continuing.')
      return
    }
    const appointment = {
      id: `${Date.now()}`,
      name: String(form.get('name')).trim(),
      email: String(form.get('email')).trim(),
      phone: String(form.get('phone')).trim(),
      service: service.name,
      serviceId: service.id,
      date: String(form.get('date')),
      time: String(form.get('time')),
      notes: String(form.get('notes')).trim(),
      price: service.price,
    }

    try {
      const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      localStorage.setItem(STORAGE_KEY, JSON.stringify([appointment, ...current]))
    } catch {
      setError('We could not save this request in your browser. Please email hello@luxesalon.com to arrange your visit.')
      return
    }

    const subject = encodeURIComponent(`Appointment request: ${appointment.service}`)
    const body = encodeURIComponent(
      `Hello Luxe,\n\nI would like to request an appointment.\n\nName: ${appointment.name}\nEmail: ${appointment.email}\nPhone: ${appointment.phone}\nTreatment: ${appointment.service}\nDate: ${appointment.date}\nTime: ${appointment.time}\nNotes: ${appointment.notes || 'None'}\n\nPlease confirm availability.`
    )
    window.location.href = `mailto:hello@luxesalon.com?subject=${subject}&body=${body}`
    setSubmitted(true)
    event.currentTarget.reset()
  }

  if (submitted) {
    return (
      <section className="section" style={{ paddingTop: 150 }}>
        <div className="container" style={{ maxWidth: 700 }}>
          <div className="form-card" style={{ textAlign: 'center' }}>
            <CheckCircle2 className="accent" size={38} style={{ margin: '0 auto 18px' }} />
            <div className="eyebrow" style={{ justifyContent: 'center' }}>Request prepared</div>
            <h1 className="section-title">One lovely moment, coming up.</h1>
            <p className="lead" style={{ margin: '16px auto 24px' }}>
              Your email app should open with the appointment details. Send that email so our team
              can confirm your preferred time. This preview keeps a copy on this device only.
            </p>
            <div className="hero-actions" style={{ justifyContent: 'center' }}>
              <Link className="button button-primary" to="/dashboard">View this device’s requests <ArrowRight size={15} /></Link>
              <Link className="button button-outline" to="/">Back to home</Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-image" style={{ backgroundImage: `url("${makeupImage}")` }} />
        <div className="container page-hero-content">
          <div className="eyebrow">Your time, beautifully spent</div>
          <h1 className="display-title">Request an appointment.</h1>
          <p>Tell us what you have in mind. We’ll confirm your preferred time by email.</p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-layout">
          <div>
            <div className="eyebrow">A note before you book</div>
            <h2 className="section-title">Let’s make it yours.</h2>
            <p className="lead">Choose a treatment and a time that suits you. Our team will be in touch to confirm availability.</p>
            <div className="feature-list">
              <div className="feature-item"><span className="feature-icon"><CalendarDays size={17} /></span><div><h3>Flexible by design</h3><p>Choose a preferred time and we’ll do our best to make it work.</p></div></div>
              <div className="feature-item"><span className="feature-icon"><CheckCircle2 size={17} /></span><div><h3>Nothing is final until confirmed</h3><p>Your request is not a confirmed booking until our team replies.</p></div></div>
            </div>
            <Link className="text-link" to="/services"><ArrowLeft size={14} /> Browse all treatments</Link>
          </div>
          <form className="form-card" onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-field full">
                <label htmlFor="service">Treatment</label>
                <select id="service" name="service" defaultValue={chosenService || ''} required>
                  <option value="" disabled>Choose your treatment</option>
                  {services.map((service) => <option key={service.id} value={service.id}>{service.name} · ${service.price} · {service.duration}</option>)}
                </select>
              </div>
              <div className="form-field"><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" placeholder="First and last name" required /></div>
              <div className="form-field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></div>
              <div className="form-field"><label htmlFor="phone">Phone number</label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+252 ..." required /></div>
              <div className="form-field"><label htmlFor="date">Preferred date</label><input id="date" name="date" type="date" min={minimumDate} required /></div>
              <div className="form-field full">
                <label htmlFor="time">Preferred time</label>
                <select id="time" name="time" defaultValue="" required>
                  <option value="" disabled>Select a time</option>
                  {slots.map((slot) => <option key={slot} value={slot}>{slot}</option>)}
                </select>
              </div>
              <div className="form-field full"><label htmlFor="notes">Anything you’d like us to know? <span className="muted">(optional)</span></label><textarea id="notes" name="notes" placeholder="Tell us about your preferences..." /></div>
              <div className="form-field full">
                <button className="button button-primary" type="submit">Prepare appointment request <ArrowRight size={15} /></button>
                <p className="form-note">Your email app will open to send this request to our studio. A local copy is saved in this browser for your reference; it is not sent to a booking server.</p>
                {error && <p className="form-message error" role="alert">{error}</p>}
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}

export default Booking
