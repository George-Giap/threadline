const sizes = ['XS', 'S', 'M', 'L', 'XL']

const black = { name: 'Black', hex: '#1c1917' }
const white = { name: 'White', hex: '#ffffff' }
const cream = { name: 'Cream', hex: '#f1eadc' }
const grey = { name: 'Grey', hex: '#8b8985' }
const camel = { name: 'Camel', hex: '#b98a56' }
const taupe = { name: 'Taupe', hex: '#7d6f6b' }
const blue = { name: 'Denim Blue', hex: '#3f6fa8' }
const indigo = { name: 'Indigo', hex: '#243447' }
const terracotta = { name: 'Terracotta', hex: '#c9573f' }

// Το πρώτο χρώμα είναι αυτό της φωτογραφίας
export const products = [
  {
    id: 1,
    name: 'Belted Wool Coat',
    category: 'Women',
    price: 129,
    image: 'images/women-coat.jpg',
    description: 'A warm, belted coat that goes over everything.',
    colors: [camel, black, grey],
    sizes,
  },
  {
    id: 2,
    name: 'Sherpa Denim Jacket',
    category: 'Men',
    price: 89,
    image: 'images/men-jacket.jpg',
    description: 'Classic denim with a soft sherpa lining.',
    colors: [blue, black],
    sizes,
  },
  {
    id: 3,
    name: 'Ribbed Knit Sweater',
    category: 'Women',
    price: 55,
    image: 'images/women-sweater.jpg',
    description: 'A relaxed roll-neck in a soft, chunky rib.',
    colors: [cream, camel, grey],
    sizes,
  },
  {
    id: 4,
    name: 'Flannel Shirt',
    category: 'Men',
    price: 45,
    image: 'images/men-flannel-shirt.jpg',
    description: 'Brushed check flannel with two chest pockets.',
    colors: [grey, camel],
    sizes,
  },
  {
    id: 5,
    name: 'Tailored Blazer',
    category: 'Women',
    price: 99,
    image: 'images/women-blazer.jpg',
    description: 'An oversized blazer with a clean, sharp shoulder.',
    colors: [taupe, black, cream],
    sizes,
  },
  {
    id: 6,
    name: 'Slim Jeans',
    category: 'Men',
    price: 59,
    image: 'images/men-jeans.jpg',
    description: 'Dark wash stretch denim with worn-in details.',
    colors: [indigo, black],
    sizes: ['30', '32', '34', '36'],
  },
  {
    id: 7,
    name: 'Belted Shirt Dress',
    category: 'Women',
    price: 59,
    oldPrice: 79,
    image: 'images/women-dress.jpg',
    description: 'An easy short-sleeved dress with a tie waist.',
    colors: [terracotta, cream, black],
    sizes,
  },
  {
    id: 8,
    name: 'Essential Tee',
    category: 'Men',
    price: 19,
    image: 'images/men-white-tee.jpg',
    description: 'The plain T-shirt you will wear every week.',
    colors: [white, black, grey],
    sizes,
  },
]