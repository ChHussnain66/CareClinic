import axios from 'axios'

const configuredApiUrl = (import.meta.env.VITE_API_URL || 'https://careclinicbackend.onrender.com')
  .replace(/\/+$/, '')
const apiBaseUrl = configuredApiUrl.endsWith('/api')
  ? configuredApiUrl
  : `${configuredApiUrl}/api`

const api = axios.create({
  baseURL: apiBaseUrl,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('careclinic-token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !error.config?.url?.endsWith('/auth/login')) {
      localStorage.removeItem('careclinic-token')
      window.location.reload()
    }
    return Promise.reject(error)
  },
)

export default api