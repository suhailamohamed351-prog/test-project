import { useState } from 'react'
import { ArrowRight, LockKeyhole, Mail, ShieldCheck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../../api'

function Login() {
  const navigate = useNavigate()
  const [mode, setMode] = useState('login')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)
    const form = new FormData(event.currentTarget)
    const payload = {
      email: String(form.get('email')).trim(),
      password: String(form.get('password')),
      ...(mode === 'register' ? { name: String(form.get('name')).trim() } : {}),
    }
    try {
      const data = await api(`/auth/${mode === 'register' ? 'register' : 'login'}`, {
        method: 'POST',
        body: JSON.stringify(payload),
      })
      localStorage.setItem('luxe-token', data.token)
      localStorage.setItem('luxe-user', JSON.stringify(data.user))
      navigate('/dashboard')
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  async function enterDemoAdmin() {
    setError('')
    try {
      const data = await api('/auth/demo-admin', { method: 'POST' })
      localStorage.setItem('luxe-token', data.token)
      localStorage.setItem('luxe-user', JSON.stringify(data.user))
      navigate('/dashboard')
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return (
    <section className="section access-section">
      <div className="container access-layout">
        <div className="access-copy">
          <div className="eyebrow">A more personal visit</div>
          <h1 className="display-title">Your Luxe, your way.</h1>
          <p className="lead">Sign in to manage your profile and keep track of your booking requests.</p>
          <div className="feature-list">
            <div className="feature-item"><span className="feature-icon"><LockKeyhole size={17} /></span><div><h3>Secure account access</h3><p>Passwords are hashed and sessions use signed tokens.</p></div></div>
            <div className="feature-item"><span className="feature-icon"><ShieldCheck size={17} /></span><div><h3>Guest booking is ready</h3><p>You can still request an appointment without an account.</p></div></div>
          </div>
        </div>
        <div className="form-card access-card">
          <div className="feature-icon"><Mail size={18} /></div>
          <div className="filter-row" style={{ margin: '18px 0' }}>
            <button type="button" className={`filter-button${mode === 'login' ? ' selected' : ''}`} onClick={() => setMode('login')}>Sign in</button>
            <button type="button" className={`filter-button${mode === 'register' ? ' selected' : ''}`} onClick={() => setMode('register')}>Create account</button>
          </div>
          <h2 className="section-title">{mode === 'login' ? 'Welcome back.' : 'Create your account.'}</h2>
          <form className="form-grid" onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div className="form-field full">
                <label htmlFor="name">Full name</label>
                <input id="name" name="name" autoComplete="name" required />
              </div>
            )}
            <div className="form-field full">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="form-field full">
              <label htmlFor="password">Password</label>
              <input id="password" name="password" type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength={6} required />
            </div>
            <div className="form-field full">
              <button className="button button-primary" type="submit" disabled={loading}>
                {loading ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'} <ArrowRight size={15} />
              </button>
            </div>
          </form>
          {error && <p className="form-message error" role="alert">{error}</p>}
          <div className="hero-actions">
            <button type="button" className="button button-outline" onClick={enterDemoAdmin}>Open demo admin <ShieldCheck size={15} /></button>
            <Link className="button button-outline" to="/booking">Book as a guest</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Login
