import { ArrowRight, LockKeyhole, Mail, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

function Login() {
  return (
    <section className="section access-section">
      <div className="container access-layout">
        <div className="access-copy">
          <div className="eyebrow">A more personal visit</div>
          <h1 className="display-title">Your Luxe, your way.</h1>
          <p className="lead">We’re making account access feel as thoughtful as your time in the studio.</p>
          <div className="feature-list">
            <div className="feature-item"><span className="feature-icon"><LockKeyhole size={17} /></span><div><h3>Guest booking is ready</h3><p>You can request an appointment without creating an account.</p></div></div>
            <div className="feature-item"><span className="feature-icon"><ShieldCheck size={17} /></span><div><h3>Your details stay yours</h3><p>This website preview is not connected to a secure account service, so we never ask for or store your password.</p></div></div>
          </div>
        </div>
        <div className="form-card access-card">
          <div className="feature-icon"><Mail size={18} /></div>
          <h2 className="section-title">Account access</h2>
          <p className="lead">Online sign-in and registration aren’t connected yet. For help with an existing visit or account, send our team a note and we’ll take care of you.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="mailto:hello@luxesalon.com?subject=Account%20access">Email the studio <ArrowRight size={15} /></a>
            <Link className="button button-outline" to="/booking">Book as a guest</Link>
          </div>
          <p className="form-note">Already requested a visit on this device? <Link className="text-link" to="/dashboard">View your local requests</Link></p>
        </div>
      </div>
    </section>
  )
}

export default Login
