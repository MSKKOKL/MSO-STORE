// Initialize Firebase Realtime Database and Re-architect data flow
import "https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js";
import "https://www.gstatic.com/firebasejs/8.10.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDvHGa0VXAoH6pkKw1ztKpDVUdxrUW27NQ",
  authDomain: "mso-store-5151a.firebaseapp.com",
  projectId: "mso-store-5151a",
  storageBucket: "mso-store-5151a.firebasestorage.app",
  messagingSenderId: "549458035345",
  appId: "1:549458035345:web:725053c3f7daab98f2f530",
  measurementId: "G-2FDWC980FQ"
};

// Initialize Firebase
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const database = firebase.database();

// Mock Initial Products Data (Only pushed once if DB is empty)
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

// Seed DB if completely empty
database.ref('products').once('value').then((snapshot) => {
    if (!snapshot.exists()) {
        const updates = {};
        initialProducts.forEach(p => updates[p.id] = p);
        database.ref('products').set(updates);
    }
});

// Initialize Local Data (Cart and Session remain local)
function initializeLocalStoreData() {
  if (!localStorage.getItem('mso_cart')) {
    localStorage.setItem('mso_cart', JSON.stringify([]));
  }
  if (!localStorage.getItem('mso_users')) {
    localStorage.setItem('mso_users', JSON.stringify([]));
  }
  if (!localStorage.getItem('mso_auth')) {
    localStorage.setItem('mso_auth', JSON.stringify(null));
  }
}
initializeLocalStoreData();

// Core Data Handling Utilities
const db = {
  // Asynchronous Database Calls (Firebase)
  getProductsAsync: function(callback) {
      database.ref('products').once('value').then((snapshot) => {
          const products = [];
          snapshot.forEach(child => {
              products.push(child.val());
          });
          callback(products);
      });
  },
  
  getProductByIdAsync: function(id, callback) {
      database.ref('products/' + id).once('value').then((snapshot) => {
          callback(snapshot.val());
      });
  },

  saveProductAsync: function(productData, callback) {
      database.ref('products/' + productData.id).set(productData).then(() => {
          if(callback) callback();
      });
  },
  
  deleteProductAsync: function(id, callback) {
      database.ref('products/' + id).remove().then(() => {
          if(callback) callback();
      });
  },

  getOrdersAsync: function(callback) {
      // Return list of all global orders
      database.ref('orders').once('value').then((snapshot) => {
          const orders = [];
          snapshot.forEach(child => {
              orders.push(child.val());
          });
          callback(orders);
      });
  },
  
  saveOrderAsync: function(order, callback) {
      database.ref('orders/' + order.id).set(order).then(() => {
          if(callback) callback();
      });
  },

  // Synchronous Local Calls (Cart/Auth)
  getCart: () => JSON.parse(localStorage.getItem('mso_cart') || '[]'),
  saveCart: (cart) => localStorage.setItem('mso_cart', JSON.stringify(cart)),
  
  getAuth: () => JSON.parse(localStorage.getItem('mso_auth') || 'null'),
  setAuth: (user) => localStorage.setItem('mso_auth', JSON.stringify(user)),
  logout: () => localStorage.setItem('mso_auth', JSON.stringify(null))
};
