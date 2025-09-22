import axios from 'axios';

// Configure API base URL via Vite env or fallback constant
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export function createApiClient(token) {
  const instance = axios.create({
    baseURL: API_BASE_URL,
  });

  instance.interceptors.request.use((config) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  return {
    login: (email, password) => instance.post('/login', { email, password }).then(r => r.data),
    listNotes: () => instance.get('/notes').then(r => r.data),
    createNote: (title, content) => instance.post('/notes', { title, content }).then(r => r.data),
    deleteNote: (id) => instance.delete(`/notes/${id}`).then(r => r.data),
    upgradeTenant: (slug) => instance.post(`/tenants/${slug}/upgrade`).then(r => r.data),
  };
}


