// Base configuration and mock database setup

// Mock Initial Products Data
const initialProducts = [
  {
    id: 'p1',
    name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    price: 348.00,
    category: 'Electronics',
    description: 'Industry leading noise cancellation with two processors and 8 microphones.',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    stock: 15,
    rating: 4.8,
    reviews: 124,
    tags: ['Best Seller']
  },
  {
    id: 'p2',
    name: 'Men\'s Minimalist Chronograph Watch',
    price: 125.50,
    category: 'Fashion',
    description: 'Sleek dark dial chronograph watch with premium leather strap.',
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    stock: 20,
    rating: 4.5,
    reviews: 89,
    tags: []
  },
  {
    id: 'p3',
    name: 'Smart Home Hub & Assistant',
    price: 89.99,
    category: 'Home Items',
    description: 'Control your smart home and get daily assistant routines voice activated.',
    image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    stock: 45,
    rating: 4.2,
    reviews: 45,
    tags: ['New Arrival']
  },
  {
    id: 'p4',
    name: 'Pro DSLR Camera with 50mm Lens',
    price: 1899.99,
    category: 'Electronics',
    description: 'Capture stunning photos with this 45MP full-frame mirrorless camera.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    stock: 5,
    rating: 4.9,
    reviews: 312,
    tags: []
  },
  {
    id: 'p5',
    name: 'Premium Leather Work Backpack',
    price: 145.00,
    category: 'Accessories',
    description: 'Water-resistant luxury backpack tailored for laptops and modern gear.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    stock: 30,
    rating: 4.7,
    reviews: 67,
    tags: []
  },
  {
    id: 'p6',
    name: '4K Ultra HD Gaming Monitor',
    price: 499.00,
    category: 'Gadgets',
    description: '27-inch 144Hz IPS display for smooth, high-fidelity gaming.',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    stock: 12,
    rating: 4.6,
    reviews: 156,
    tags: ['Best Seller']
  }
];

// Initialize Data in Local Storage
function initializeStoreData() {
  if (!localStorage.getItem('mso_products')) {
    localStorage.setItem('mso_products', JSON.stringify(initialProducts));
  }
  if (!localStorage.getItem('mso_cart')) {
    localStorage.setItem('mso_cart', JSON.stringify([]));
  }
  if (!localStorage.getItem('mso_users')) {
    localStorage.setItem('mso_users', JSON.stringify([]));
  }
  if (!localStorage.getItem('mso_orders')) {
    localStorage.setItem('mso_orders', JSON.stringify([]));
  }
  if (!localStorage.getItem('mso_auth')) {
    localStorage.setItem('mso_auth', JSON.stringify(null));
  }
}

// Data Handling Utilities
const db = {
  getProducts: () => JSON.parse(localStorage.getItem('mso_products') || '[]'),
  saveProducts: (products) => localStorage.setItem('mso_products', JSON.stringify(products)),
  
  getCart: () => JSON.parse(localStorage.getItem('mso_cart') || '[]'),
  saveCart: (cart) => localStorage.setItem('mso_cart', JSON.stringify(cart)),
  
  getAuth: () => JSON.parse(localStorage.getItem('mso_auth') || 'null'),
  setAuth: (user) => localStorage.setItem('mso_auth', JSON.stringify(user)),
  logout: () => localStorage.setItem('mso_auth', JSON.stringify(null))
};

// Start initialization
initializeStoreData();
