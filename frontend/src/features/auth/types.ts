export type UserRole = 'student' | 'college'
export type AuthMode = 'login' | 'register'
export type AuthValues = Record<string, string>
export type AuthErrors = Record<string, string>

interface AuthField {
  name: string
  label: string
  type: 'text' | 'email' | 'tel' | 'password'
  autoComplete?: string
  placeholder?: string
}

export const authFields: Record<UserRole, Record<AuthMode, AuthField[]>> = {
  student: {
    login: [
      { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
      { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
    ],
    register: [
      { name: 'fullName', label: 'Full Name', type: 'text', autoComplete: 'name' },
      { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
      { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', placeholder: '10-digit mobile number' },
      { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
      { name: 'confirmPassword', label: 'Confirm Password', type: 'password', autoComplete: 'new-password' },
    ],
  },
  college: {
    login: [
      { name: 'officialEmail', label: 'Official Email', type: 'email', autoComplete: 'email' },
      { name: 'password', label: 'Password', type: 'password', autoComplete: 'current-password' },
    ],
    register: [
      { name: 'collegeName', label: 'College Name', type: 'text' },
      { name: 'collegeCode', label: 'College Code', type: 'text' },
      { name: 'adminName', label: 'Admin Name', type: 'text', autoComplete: 'name' },
      { name: 'officialEmail', label: 'Official Email', type: 'email', autoComplete: 'email' },
      { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
    ],
  },
}
