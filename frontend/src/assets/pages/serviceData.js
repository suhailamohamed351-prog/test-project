import hairCutImage from './images/hair-cut.jpg'
import hairColorImage from './images/hair-color.jpg'
import facialImage from './images/facial.jpg'
import nailsImage from './images/nails.jpg'
import makeupImage from './images/makeup.jpg'
import bridalImage from './images/bridal.jpg'

export const services = [
  {
    id: 'signature-cut',
    name: 'Signature cut & style',
    category: 'Hair',
    duration: '60 min',
    price: 45,
    description: 'A considered cut, tailored finish, and a little time to reset.',
    image: hairCutImage,
  },
  {
    id: 'color-ritual',
    name: 'Colour ritual',
    category: 'Hair',
    duration: '90 min',
    price: 85,
    description: 'Dimensional, beautiful colour with a restorative gloss finish.',
    image: hairColorImage,
  },
  {
    id: 'glow-facial',
    name: 'The glow facial',
    category: 'Skin',
    duration: '60 min',
    price: 65,
    description: 'A calming, customised facial that leaves skin feeling renewed.',
    image: facialImage,
  },
  {
    id: 'manicure',
    name: 'Studio manicure',
    category: 'Nails',
    duration: '50 min',
    price: 38,
    description: 'Thoughtful nail care, cuticle work, and your choice of finish.',
    image: nailsImage,
  },
  {
    id: 'makeup',
    name: 'Soft-glam makeup',
    category: 'Makeup',
    duration: '75 min',
    price: 75,
    description: 'Effortless, camera-ready makeup designed around your features.',
    image: makeupImage,
  },
  {
    id: 'bridal',
    name: 'The bridal edit',
    category: 'Makeup',
    duration: '120 min',
    price: 199,
    description: 'A personalised bridal beauty session for your most meaningful day.',
    image: bridalImage,
  },
]

export const formatPrice = (price) => `$${price}`
