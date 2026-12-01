import pinkRoomImage from './images/pink room.png'
import pinkBeautyImage from './images/pink.png'
import hairCutImage from './images/hair-cut.jpg'
import facialImage from './images/facial.jpg'
import nailsImage from './images/nails.jpg'
import bridalImage from './images/bridal.jpg'

const looks = [
  ['Soft dimension', hairCutImage],
  ['The studio', pinkRoomImage],
  ['Natural glow', pinkBeautyImage],
  ['A fresh finish', facialImage],
  ['The little details', nailsImage],
  ['Bridal beauty', bridalImage],
]

function Gallery() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-image" style={{ backgroundImage: `url("${looks[1][1]}")` }} />
        <div className="container page-hero-content">
          <div className="eyebrow">A glimpse into Luxe</div>
          <h1 className="display-title">The look. The feeling.</h1>
          <p>A few moments from the studio, our work, and the people who make it special.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {looks.map(([caption, image]) => (
              <figure className="gallery-item" key={caption}>
                <img src={image} alt={caption} loading="lazy" />
                <figcaption className="gallery-caption">{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Gallery
