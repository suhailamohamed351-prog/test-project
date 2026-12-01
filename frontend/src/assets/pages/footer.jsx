import { ArrowUpRight, Clock3, MapPin, Phone, Scissors } from 'lucide-react'
import { Link } from 'react-router-dom'

const footerLinks = [
  ['Our story', '/about'],
  ['Treatments', '/services'],
  ['Lookbook', '/gallery'],
  ['Get in touch', '/contact'],
]

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="brand" to="/">
              <span className="brand-mark"><Scissors size={17} strokeWidth={1.5} /></span>
              <span className="brand-copy">
                <span className="brand-name">LUXE</span>
                <span className="brand-caption">BEAUTY STUDIO</span>
              </span>
            </Link>
            <p className="footer-about">
              A considered approach to beauty. Thoughtful treatments, expert hands, and a little
              time that is entirely yours.
            </p>
          </div>
          <div>
            <h2 className="footer-heading">Explore</h2>
            <div className="footer-links">
              {footerLinks.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}
            </div>
          </div>
          <div>
            <h2 className="footer-heading">Find us</h2>
            <div className="footer-links">
              <a href="https://maps.google.com/?q=Mogadishu+Somalia" target="_blank" rel="noreferrer">
                <MapPin size={13} /> Mogadishu, Somalia
              </a>
              <a href="tel:+252612345678"><Phone size={13} /> +252 61 234 5678</a>
              <a href="mailto:hello@luxesalon.com">hello@luxesalon.com</a>
            </div>
          </div>
          <div>
            <h2 className="footer-heading">Hours</h2>
            <div className="footer-links">
              <span><Clock3 size={13} /> Mon – Sat · 9am–8pm</span>
              <span>Sunday · 10am–6pm</span>
              <Link className="text-link" to="/booking">Reserve your time <ArrowUpRight size={13} /></Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Luxe Beauty Studio. All rights reserved.</span>
          <span>Made for your moment.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
