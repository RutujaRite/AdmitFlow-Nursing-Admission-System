const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^\d{10}$/
//defines the frontend fields and validation rules 
export const AUTH_FIELDS = {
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

// Keep required-field, email, phone, and password checks outside the form component.

export function validateAuthForm(role, mode, values) {
  const errors = {}

  AUTH_FIELDS[role][mode].forEach((field) => {
    const value = values[field.name]?.trim() || ''
    if (!value) {
      errors[field.name] = `${field.label} is required.`
    } else if (field.type === 'email' && !EMAIL_PATTERN.test(value)) {
      errors[field.name] = 'Enter a valid email address.'
    } else if (field.name === 'phone' && !PHONE_PATTERN.test(value)) {
      errors[field.name] = 'Enter a valid 10-digit phone number.'
    }
  })

  if (
    role === 'student' &&
    mode === 'register' &&
    values.password &&
    values.confirmPassword &&
    values.password !== values.confirmPassword
  ) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  return errors
}
