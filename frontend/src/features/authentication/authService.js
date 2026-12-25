import api from '../../services/api'
//defined the intended APi path such as 
const AUTH_ENDPOINTS = {
  student: {
    login: '/api/auth/student/login',
    register: '/api/auth/student/register',
  },
  college: {
    login: '/api/auth/college/login',
    register: '/api/auth/college/register',
  },
}

// Use mock success by default until the Spring Boot endpoints are available.
export async function submitAuthForm(role, mode, values) {
  const endpoint = AUTH_ENDPOINTS[role]?.[mode]
  if (!endpoint) throw new Error('Unsupported authentication action.')

  if (import.meta.env.VITE_AUTH_MOCK !== 'false') {
    await new Promise((resolve) => window.setTimeout(resolve, 700))
    return { success: true }
  }

  return api.post(endpoint, values)
}
