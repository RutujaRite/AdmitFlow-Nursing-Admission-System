import type { AuthMode, AuthValues, UserRole } from './types'

const authEndpoints: Record<UserRole, Record<AuthMode, string>> = {
  student: {
    login: '/api/auth/student/login',
    register: '/api/auth/student/register',
  },
  college: {
    login: '/api/auth/college/login',
    register: '/api/auth/college/register',
  },
}

// Replace this simulated request with fetch() when the Spring Boot endpoints are ready.
export async function submitAuthForm(
  role: UserRole,
  mode: AuthMode,
  values: AuthValues,
): Promise<void> {
  const endpoint = authEndpoints[role][mode]
  void endpoint
  void values
  await new Promise((resolve) => window.setTimeout(resolve, 700))
}
