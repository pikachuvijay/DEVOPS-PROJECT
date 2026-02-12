const API_URL = 'http://localhost:5000/api';

// Helper to get auth token
const getToken = (): string | null => {
  return localStorage.getItem('velure_token');
};

// Helper for authenticated requests
const authHeaders = () => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
});

// ============ AUTH API ============

export const authAPI = {
  register: async (data: { firstName: string; lastName: string; email: string; password: string }) => {
    const res = await fetch(`${API_URL}/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    const result = await res.json();
    localStorage.setItem('velure_token', result.token);
    localStorage.setItem('velure_user', JSON.stringify(result));
    return result;
  },

  login: async (email: string, password: string) => {
    const res = await fetch(`${API_URL}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    const result = await res.json();
    localStorage.setItem('velure_token', result.token);
    localStorage.setItem('velure_user', JSON.stringify(result));
    return result;
  },

  logout: () => {
    localStorage.removeItem('velure_token');
    localStorage.removeItem('velure_user');
  },

  getProfile: async () => {
    const res = await fetch(`${API_URL}/users/profile`, {
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  updateProfile: async (data: Partial<{ firstName: string; lastName: string; email: string; phone: string; password: string }>) => {
    const res = await fetch(`${API_URL}/users/profile`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    const result = await res.json();
    localStorage.setItem('velure_token', result.token);
    localStorage.setItem('velure_user', JSON.stringify(result));
    return result;
  },

  isAuthenticated: (): boolean => {
    return !!getToken();
  },

  getUser: () => {
    const user = localStorage.getItem('velure_user');
    return user ? JSON.parse(user) : null;
  },
};

// ============ PRODUCTS API ============

export const productsAPI = {
  getAll: async (params?: {
    category?: string;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    color?: string;
    size?: string;
    search?: string;
    sort?: string;
    page?: number;
    limit?: number;
  }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.set(key, String(value));
      });
    }
    const res = await fetch(`${API_URL}/products?${searchParams}`);
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  getById: async (id: string) => {
    const res = await fetch(`${API_URL}/products/${id}`);
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  getByCategory: async (category: string, params?: { page?: number; limit?: number; sort?: string }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.set(key, String(value));
      });
    }
    const res = await fetch(`${API_URL}/products/category/${category}?${searchParams}`);
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  getFeatured: async () => {
    const res = await fetch(`${API_URL}/products/featured`);
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  getNewArrivals: async () => {
    const res = await fetch(`${API_URL}/products/new-arrivals`);
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  getBestSellers: async () => {
    const res = await fetch(`${API_URL}/products/best-sellers`);
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },
};

// ============ CART API ============

export const cartAPI = {
  get: async () => {
    const res = await fetch(`${API_URL}/cart`, {
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  addItem: async (productId: string, quantity: number = 1, color?: string, size?: string) => {
    const res = await fetch(`${API_URL}/cart/add`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ productId, quantity, color, size }),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  updateItem: async (productId: string, quantity: number, color?: string, size?: string) => {
    const res = await fetch(`${API_URL}/cart/update`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify({ productId, quantity, color, size }),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  removeItem: async (productId: string, color?: string, size?: string) => {
    const res = await fetch(`${API_URL}/cart/remove`, {
      method: 'DELETE',
      headers: authHeaders(),
      body: JSON.stringify({ productId, color, size }),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  clear: async () => {
    const res = await fetch(`${API_URL}/cart/clear`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  sync: async (items: { productId: string; quantity: number; color?: string; size?: string }[]) => {
    const res = await fetch(`${API_URL}/cart/sync`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ items }),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },
};

// ============ WISHLIST API ============

export const wishlistAPI = {
  get: async () => {
    const res = await fetch(`${API_URL}/wishlist`, {
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  addProduct: async (productId: string) => {
    const res = await fetch(`${API_URL}/wishlist/add`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ productId }),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  removeProduct: async (productId: string) => {
    const res = await fetch(`${API_URL}/wishlist/remove`, {
      method: 'DELETE',
      headers: authHeaders(),
      body: JSON.stringify({ productId }),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  check: async (productId: string) => {
    const res = await fetch(`${API_URL}/wishlist/check/${productId}`, {
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  clear: async () => {
    const res = await fetch(`${API_URL}/wishlist/clear`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  sync: async (productIds: string[]) => {
    const res = await fetch(`${API_URL}/wishlist/sync`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ productIds }),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },
};

// ============ ORDERS API ============

export const ordersAPI = {
  create: async (data: {
    shippingAddress: {
      fullName: string;
      addressLine1: string;
      addressLine2?: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
      phone: string;
    };
    paymentMethod: string;
    promoCode?: string;
  }) => {
    const res = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  getAll: async (params?: { page?: number; limit?: number }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.set(key, String(value));
      });
    }
    const res = await fetch(`${API_URL}/orders?${searchParams}`, {
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  getById: async (id: string) => {
    const res = await fetch(`${API_URL}/orders/${id}`, {
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  cancel: async (id: string) => {
    const res = await fetch(`${API_URL}/orders/${id}/cancel`, {
      method: 'PUT',
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },
};

// ============ REVIEWS API ============

export const reviewsAPI = {
  getByProduct: async (productId: string, params?: { page?: number; limit?: number; sort?: string }) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.set(key, String(value));
      });
    }
    const res = await fetch(`${API_URL}/reviews/product/${productId}?${searchParams}`);
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  create: async (data: { productId: string; rating: number; title?: string; comment: string; images?: string[] }) => {
    const res = await fetch(`${API_URL}/reviews`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  update: async (id: string, data: { rating?: number; title?: string; comment?: string; images?: string[] }) => {
    const res = await fetch(`${API_URL}/reviews/${id}`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  delete: async (id: string) => {
    const res = await fetch(`${API_URL}/reviews/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  markHelpful: async (id: string) => {
    const res = await fetch(`${API_URL}/reviews/${id}/helpful`, {
      method: 'PUT',
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  getUserReviews: async () => {
    const res = await fetch(`${API_URL}/reviews/user`, {
      headers: authHeaders(),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },
};
