import axios from 'axios'

const API_URL = 'http://localhost:8080/api'

const api = axios.create({ baseURL: API_URL })

// Interceptor: adjunta el token JWT (de LocalStorage) a cada peticion
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Si el token expira (401), limpia y manda al login
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('username')
      if (window.location.pathname !== '/login') window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

// ===== Autenticacion =====
export const login = (username, password) =>
  api.post('/auth/login', { username, password })

export const register = (username, password) =>
  api.post('/auth/register', { username, password })

// ===== CRUD estudiantes =====
export const getStudents = () => api.get('/students')
export const createStudent = (data) => api.post('/students', data)
export const updateStudent = (id, data) => api.put(`/students/${id}`, data)
export const deleteStudent = (id) => api.delete(`/students/${id}`)

export default api
