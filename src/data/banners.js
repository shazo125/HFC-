export const banners = [
  {
    id: 1,
    badge: 'ALUMNI BURGERS',
    title: 'Zinger Burger',
    discount: '20% OFF',
    desc: 'Spicy. Crunchy. Delicious.',
    bg: 'linear-gradient(135deg, #1a1a1a 0%, #2d1a00 100%)',
    img: '/images/banner1.jpg',
  },
  {
    id: 2,
    badge: 'SPECIAL DEAL',
    title: 'Cheese Pizza',
    discount: '15% OFF',
    desc: 'Cheesy. Crispy. Perfect.',
    bg: 'linear-gradient(135deg, #1a0a00 0%, #3d1a00 100%)',
    img: '/images/banner2.jpg',
  },
  {
    id: 3,
    badge: "TODAY'S SPECIAL",
    title: 'Chicken Biryani',
    discount: '25% OFF',
    desc: 'Aromatic. Rich. Flavorful.',
    bg: 'linear-gradient(135deg, #0a1a00 0%, #1a3d00 100%)',
    img: '/images/banner3.jpg',
  },
]

export const categories = [
  { id: 1, label: 'Burgers',  icon: 'fas fa-hamburger' },
  { id: 2, label: 'Pizza',    icon: 'fas fa-pizza-slice' },
  { id: 3, label: 'Biryani',  icon: 'fas fa-bowl-rice' },
  { id: 4, label: 'Drinks',   icon: 'fas fa-cup-straw' },
  { id: 5, label: 'Desserts', icon: 'fas fa-cake-candles' },
  { id: 6, label: 'More',     icon: 'fas fa-grip' },
]

export const featuredFoods = [
  { id: 1, name: 'Zinger Burger',   rating: 4.8, reviews: 120, price: 500,  img: '/images/burger.jpg',  tag: 'Bestseller' },
  { id: 2, name: 'Cheese Pizza',    rating: 4.7, reviews: 95,  price: 1200, img: '/images/pizza.jpg',   tag: 'Popular' },
  { id: 3, name: 'Chicken Biryani', rating: 4.9, reviews: 160, price: 300,  img: '/images/biryani.jpg', tag: 'Hot' },
  { id: 4, name: 'Fresh Juice',     rating: 4.6, reviews: 75,  price: 150,  img: '/images/juice.jpg',   tag: 'Fresh' },
]

export const popularFoods = [
  { id: 1, name: 'Shawarma Roll',   desc: 'Juicy chicken shawarma with fresh veggies & special sauce.', rating: 4.6, reviews: 80,  price: 250, img: '/images/shawarma.jpg' },
  { id: 2, name: 'French Fries',    desc: 'Crispy golden fries with special seasoning.',                 rating: 4.5, reviews: 60,  price: 200, img: '/images/fries.jpg' },
  { id: 3, name: 'Chicken Wings',   desc: 'Crispy spicy wings with dipping sauce.',                     rating: 4.7, reviews: 110, price: 450, img: '/images/wings.jpg' },
  { id: 4, name: 'Chocolate Shake', desc: 'Rich creamy chocolate milkshake.',                           rating: 4.8, reviews: 55,  price: 350, img: '/images/shake.jpg' },
]

export const allMenuItems = [
  { id: 101, name: 'Zinger Burger',      category: 'Burgers',  price: 500,  rating: 4.8, reviews: 120, desc: 'Crispy fried chicken with spicy sauce',    img: '/images/burger.jpg',  tag: 'Bestseller' },
  { id: 102, name: 'Double Smash',       category: 'Burgers',  price: 750,  rating: 4.7, reviews: 88,  desc: 'Double patty smash burger with cheese',     img: '/images/burger.jpg',  tag: 'New' },
  { id: 103, name: 'BBQ Burger',         category: 'Burgers',  price: 650,  rating: 4.6, reviews: 65,  desc: 'Smoky BBQ sauce with grilled chicken',      img: '/images/burger.jpg',  tag: '' },
  { id: 201, name: 'Cheese Pizza',       category: 'Pizza',    price: 1200, rating: 4.7, reviews: 95,  desc: 'Loaded with mozzarella cheese',             img: '/images/pizza.jpg',   tag: 'Popular' },
  { id: 202, name: 'BBQ Chicken Pizza',  category: 'Pizza',    price: 1400, rating: 4.8, reviews: 110, desc: 'Smoky BBQ chicken with bell peppers',       img: '/images/pizza.jpg',   tag: 'Hot' },
  { id: 301, name: 'Chicken Biryani',    category: 'Biryani',  price: 300,  rating: 4.9, reviews: 160, desc: 'Aromatic basmati rice with tender chicken', img: '/images/biryani.jpg', tag: 'Hot' },
  { id: 401, name: 'Fresh Juice',        category: 'Drinks',   price: 150,  rating: 4.6, reviews: 75,  desc: 'Freshly squeezed seasonal fruit juice',     img: '/images/juice.jpg',   tag: 'Fresh' },
  { id: 402, name: 'Chocolate Shake',    category: 'Drinks',   price: 350,  rating: 4.8, reviews: 55,  desc: 'Rich creamy chocolate milkshake',           img: '/images/shake.jpg',   tag: '' },
  { id: 501, name: 'Chocolate Brownie',  category: 'Desserts', price: 250,  rating: 4.7, reviews: 48,  desc: 'Warm fudgy brownie with ice cream',         img: '/images/shake.jpg',   tag: '' },
]
