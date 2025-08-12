const API_CONFIG = {
  // Production API endpoints
  apiUrl: import.meta.env.VITE_API_URL || 'https://api.algocart.com',
  
  // API endpoints
  endpoints: {
    auth: {
      login: '/auth/login',
      register: '/auth/register',
    },
    products: {
      list: '/products',
      detail: '/products/:id',
    },
    cart: {
      add: '/cart/add',
      update: '/cart/update',
      remove: '/cart/remove',
    },
  },

  // API configuration
  headers: {
    'Content-Type': 'application/json',
  },
};

export default API_CONFIG;
