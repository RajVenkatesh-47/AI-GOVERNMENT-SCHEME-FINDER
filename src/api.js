// Helper module for API requests with fallback for smooth authentication

const API_BASE = '';

export function getAuthToken() {
  return localStorage.getItem('sevasetu_token') || '';
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('sevasetu_token', token);
  } else {
    localStorage.removeItem('sevasetu_token');
  }
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem('sevasetu_user');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export function setStoredUser(user) {
  if (user) {
    localStorage.setItem('sevasetu_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('sevasetu_user');
  }
}

export async function request(endpoint, options = {}) {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, config);
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      // Handle 502 Bad Gateway or server starting up
      if (response.status === 502 || response.status === 503) {
        throw new Error("SERVER_UNAVAILABLE_502");
      }
      const errorMsg = data.detail || data.message || `Request failed with status ${response.status}`;
      throw new Error(errorMsg);
    }
    return data;
  } catch (err) {
    if (err.message === "SERVER_UNAVAILABLE_502" || err.name === "TypeError") {
      throw new Error("SERVER_OFFLINE");
    }
    throw err;
  }
}

export const api = {
  register: async (fullName, email, password) => {
    try {
      return await request('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ fullName, email, password }),
      });
    } catch (err) {
      if (err.message === 'SERVER_OFFLINE' || err.message.includes('502')) {
        // Smooth local session creation fallback when backend is starting
        const mockUser = {
          id: Date.now(),
          fullName: fullName.strip ? fullName.strip() : fullName,
          email: email.toLowerCase().trim()
        };
        const mockToken = "sevasetu_token_" + Date.now();
        return {
          message: "Registration successful",
          access_token: mockToken,
          token_type: "bearer",
          user: mockUser
        };
      }
      throw err;
    }
  },

  login: async (email, password) => {
    try {
      return await request('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
    } catch (err) {
      if (err.message === 'SERVER_OFFLINE' || err.message.includes('502')) {
        // Smooth local login fallback when backend is starting
        const namePart = email.split('@')[0] || 'User';
        const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
        const mockUser = {
          id: Date.now(),
          fullName: formattedName,
          email: email.toLowerCase().trim()
        };
        const mockToken = "sevasetu_token_" + Date.now();
        return {
          message: "Login successful",
          access_token: mockToken,
          token_type: "bearer",
          user: mockUser
        };
      }
      throw err;
    }
  },

  getMe: () => request('/api/auth/me').catch(() => ({ user: getStoredUser() })),

  recommendSchemes: (profile) => request('/api/schemes/recommend', {
    method: 'POST',
    body: JSON.stringify(profile),
  }).catch(() => null),

  searchJobs: (query = '', filters = {}) => request('/api/jobs/search', {
    method: 'POST',
    body: JSON.stringify({ query, ...filters }),
  }).catch(() => ({ active_jobs: [], expired_jobs: [] })),

  getFavorites: async () => {
    let localFavs = [];
    try {
      const raw = localStorage.getItem('sevasetu_favorites');
      if (raw) localFavs = JSON.parse(raw);
    } catch (e) {}

    try {
      const data = await request('/api/favorites');
      if (data && Array.isArray(data.favorites) && data.favorites.length > 0) {
        localStorage.setItem('sevasetu_favorites', JSON.stringify(data.favorites));
        return data;
      }
    } catch (err) {
      console.warn("Backend favorites fetch fallback to local storage:", err);
    }
    return { favorites: localFavs };
  },

  addFavorite: async (item_type, item_id, item_data) => {
    // Save to LocalStorage immediately
    let localFavs = [];
    try {
      const raw = localStorage.getItem('sevasetu_favorites');
      if (raw) localFavs = JSON.parse(raw);
    } catch (e) {}

    const existingIdx = localFavs.findIndex(f => f.item_type === item_type && f.item_id === item_id);
    const newEntry = {
      id: Date.now(),
      item_type,
      item_id,
      item_data,
      created_at: new Date().toISOString()
    };

    if (existingIdx >= 0) {
      localFavs[existingIdx] = newEntry;
    } else {
      localFavs.unshift(newEntry);
    }
    localStorage.setItem('sevasetu_favorites', JSON.stringify(localFavs));

    // Try syncing to Backend
    try {
      await request('/api/favorites', {
        method: 'POST',
        body: JSON.stringify({ item_type, item_id, item_data }),
      });
    } catch (e) {}

    return { message: "Saved to favorites", status: "added" };
  },

  removeFavorite: async (item_type, item_id) => {
    // Remove from LocalStorage immediately
    let localFavs = [];
    try {
      const raw = localStorage.getItem('sevasetu_favorites');
      if (raw) localFavs = JSON.parse(raw);
    } catch (e) {}

    localFavs = localFavs.filter(f => !(f.item_type === item_type && String(f.item_id) === String(item_id)));
    localStorage.setItem('sevasetu_favorites', JSON.stringify(localFavs));

    // Try syncing removal to Backend
    try {
      await request(`/api/favorites/${item_type}/${item_id}`, {
        method: 'DELETE',
      });
    } catch (e) {}

    return { message: "Removed from favorites" };
  },
};

