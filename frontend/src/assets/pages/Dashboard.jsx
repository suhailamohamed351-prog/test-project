import { useEffect, useState } from 'react'
import { CalendarDays, Trash2, LogOut } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../../api'

const STORAGE_KEY = 'luxe-appointments'

function readLocalAppointments() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(value) ? value : []
  } catch {
    return []
  }
}

function Dashboard() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const user = JSON.parse(localStorage.getItem('luxe-user') || 'null')
  const isAdmin = user?.role === 'admin'
  const sessionKey = user ? `${user.role}:${user.email}:${user.id}` : ''
  const [loading, setLoading] = useState(Boolean(user))
  const [appointments, setAppointments] = useState(() => user ? [] : readLocalAppointments())

  async function loadAppointments() {
    setLoading(true)
    setError('')
    try {
      const data = await api(isAdmin ? '/bookings' : '/bookings/mine')
      setAppointments(data.bookings)
    } catch (requestError) {
      if (!isAdmin) setAppointments(readLocalAppointments())
      setError(isAdmin ? requestError.message : 'Showing appointments saved on this device because the account session could not be loaded.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!sessionKey) return

    let active = true
    api(isAdmin ? '/bookings' : '/bookings/mine')
      .then((data) => {
        if (active) setAppointments(data.bookings)
      })
      .catch((requestError) => {
        if (!active) return
        if (!isAdmin) setAppointments(readLocalAppointments())
        setError(isAdmin ? requestError.message : 'Showing appointments saved on this device because the account session could not be loaded.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [isAdmin, sessionKey])

  async function updateStatus(id, status) {
    try {
      await api(`/bookings/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) })
      await loadAppointments()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  async function removeAppointment(id) {
    try {
      await api(`/bookings/${id}`, { method: 'DELETE' })
      await loadAppointments()
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  function removeLocalAppointment(id) {
    const next = appointments.filter((appointment) => appointment.id !== id)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setAppointments(next)
  }

  function signOut() {
    localStorage.removeItem('luxe-token')
    localStorage.removeItem('luxe-user')
    navigate('/login')
  }

  return (
    <section className="section dashboard-section">
      <div className="container dashboard-container">
        <div className="dashboard-heading">
          <div>
            <div className="eyebrow">{isAdmin ? 'Studio management' : 'Your visit details'}</div>
            <h1 className="display-title">{isAdmin ? 'Booking dashboard.' : 'Your requests.'}</h1>
          </div>
          {user && (
            <button type="button" className="button button-outline" onClick={signOut}>
              <LogOut size={14} /> Sign out
            </button>
          )}
        </div>
        <p className="lead">
          {isAdmin
            ? `Welcome, ${user.name}. Review requests and manage their confirmation status.`
            : 'Your appointment requests are shown below.'}
        </p>
        {error && <p className="form-message error" role="alert">{error}</p>}
        {loading ? (
          <div className="empty-state">Loading appointments...</div>
        ) : appointments.length ? (
          <div className="booking-list">
            {appointments.map((appointment) => {
              const id = appointment._id || appointment.id
              return (
                <article className="booking-row" key={id}>
                  <div>
                    <span className={`status-pill status-${appointment.status || 'pending'}`}>{appointment.status || 'Request saved'}</span>
                    <h3 style={{ marginTop: 10 }}>{appointment.service}</h3>
                    <p>{appointment.date} at {appointment.time} · {appointment.name}</p>
                    <p>{appointment.email}{appointment.phone ? ` · ${appointment.phone}` : ''}</p>
                    {appointment.notes && <p>Note: {appointment.notes}</p>}
                  </div>
                  {isAdmin ? (
                    <div className="admin-actions">
                      <select value={appointment.status || 'pending'} onChange={(event) => updateStatus(id, event.target.value)} aria-label={`Status for ${appointment.service}`}>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <button className="button button-outline" type="button" onClick={() => removeAppointment(id)}>
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  ) : user ? null : (
                    <button className="button button-outline" type="button" onClick={() => removeLocalAppointment(id)}>
                      <Trash2 size={14} /> Remove
                    </button>
                  )}
                </article>
              )
            })}
          </div>
        ) : (
          <div className="empty-state">
            <CalendarDays size={24} />
            <h2 className="service-name">Nothing on the calendar yet.</h2>
            <p>{isAdmin ? 'New guest bookings will appear here.' : 'Request a visit to add it to the calendar.'}</p>
            <Link className="button button-primary" style={{ marginTop: 18 }} to="/booking">Request a visit</Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default Dashboard
