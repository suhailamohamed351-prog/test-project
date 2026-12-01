import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services, formatPrice } from './serviceData'
import hairColorImage from './images/hair-color.jpg'

const categories = ['All treatments', 'Hair', 'Skin', 'Nails', 'Makeup']

function Services() {
  const [category, setCategory] = useState('All treatments')
  const visibleServices = category === 'All treatments'
    ? services
    : services.filter((service) => service.category === category)

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-image" style={{ backgroundImage: `url("${hairColorImage}")` }} />
        <div className="container page-hero-content">
          <div className="eyebrow">Find your feel-good</div>
          <h1 className="display-title">Treatments with intention.</h1>
          <p>Expertly delivered, thoughtfully tailored, and always centred around you.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div className="eyebrow">The menu</div>
            <h2 className="section-title">A little something for every you.</h2>
            <p className="lead">All services begin with a consultation. We’ll help you find the right treatment for the result you want.</p>
          </div>
          <div className="filter-row" role="group" aria-label="Filter treatments">
            {categories.map((item) => (
              <button
                type="button"
                key={item}
                className={`filter-button${category === item ? ' selected' : ''}`}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="service-grid">
            {visibleServices.map((service) => (
              <article className="service-card" key={service.id}>
                <img className="service-image" src={service.image} alt={`${service.name} treatment`} loading="lazy" />
                <div className="service-card-body">
                  <div className="service-meta"><span>{service.category}</span><span>{service.duration}</span></div>
                  <h3 className="service-name">{service.name}</h3>
                  <p className="service-description">{service.description}</p>
                  <div className="service-price-row">
                    <span className="service-price">{formatPrice(service.price)}</span>
                    <Link className="text-link" to={`/booking?service=${service.id}`}>Request this <ArrowUpRight size={14} /></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Services
