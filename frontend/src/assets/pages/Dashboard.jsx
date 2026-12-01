import { useState } from 'react'
import { CalendarDays, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'

const STORAGE_KEY = 'luxe-appointments'

function readAppointments() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    if (!Array.isArray(value)) {
      return { appointments: [], error: 'Saved visit data is in an unexpected format. Remove it using your browser storage settings or contact the studio.' }
    }
    return { appointments: value, error: '' }
  } catch {
    return { appointments: [], error: 'Saved visit data could not be read. You can still request a visit or contact the studio directly.' }
  }
}

function Dashboard() {
  const [saved] = useState(readAppointments)
  const [appointments, setAppointments] = useState(saved.appointments)
  const [error, setError] = useState(saved.error)

  function removeAppointment(id) {
    const next = appointments.filter((appointment) => appointment.id !== id)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      setAppointments(next)
    } catch {
      setError('We could not update browser storage. The request has not been removed.')
    }
  }

  return (
    <section className="section dashboard-section">
      <div className="container dashboard-container">
        <div className="eyebrow">Your visit details</div>
        <h1 className="display-title">Your requests.</h1>
        <p className="lead">Appointment requests saved on this browser are listed here. They are not confirmed until the studio replies.</p>
        <div className="notice-box" style={{ margin: '24px 0' }}>
          This preview stores requests in your current browser only. They are not sent to Luxe automatically. If you haven’t sent the email request, please contact <a className="accent" href="mailto:hello@luxesalon.com">hello@luxesalon.com</a>.
        </div>
        {error && <p className="form-message error" role="alert">{error}</p>}
        {appointments.length ? (
          <div className="booking-list">
            {appointments.map((appointment) => (
              <article className="booking-row" key={appointment.id}>
                <div>
                  <span className="status-pill">Request saved on this device</span>
                  <h3 style={{ marginTop: 10 }}>{appointment.service}</h3>
                  <p>{appointment.date} at {appointment.time} · {appointment.name}</p>
                  <p>{appointment.email}{appointment.phone ? ` · ${appointment.phone}` : ''}</p>
                </div>
                <button className="button button-outline" type="button" onClick={() => removeAppointment(appointment.id)} aria-label={`Remove ${appointment.service} request`}>
                  <Trash2 size={14} /> Remove
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <CalendarDays size={24} />
            <h2 className="service-name">Nothing on the calendar just yet.</h2>
            <p>When you request a visit from this browser, you’ll find a copy here.</p>
            <Link className="button button-primary" style={{ marginTop: 18 }} to="/booking">Request a visit</Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default Dashboard
