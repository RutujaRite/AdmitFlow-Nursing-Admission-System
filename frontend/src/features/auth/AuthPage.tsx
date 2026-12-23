import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { submitAuthForm } from './authApi'
import { authFields, type AuthErrors, type AuthMode, type AuthValues, type UserRole } from './types'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Keep required-field and format checks centralized for every role and mode.
function validateForm(role: UserRole, mode: AuthMode, values: AuthValues): AuthErrors {
  const errors: AuthErrors = {}

  authFields[role][mode].forEach((field) => {
    const value = values[field.name]?.trim() ?? ''
    if (!value) {
      errors[field.name] = `${field.label} is required.`
    } else if (field.type === 'email' && !emailPattern.test(value)) {
      errors[field.name] = 'Enter a valid email address.'
    } else if (field.name === 'phone' && !/^\d{10}$/.test(value)) {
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

export default function AuthPage() {
  const [role, setRole] = useState<UserRole>('student')
  const [mode, setMode] = useState<AuthMode>('login')
  const [values, setValues] = useState<AuthValues>({})
  const [errors, setErrors] = useState<AuthErrors>({})
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const fields = authFields[role][mode]

  // Changing role or mode clears old values, errors, and password visibility.
  function changeSelection(nextRole: UserRole, nextMode: AuthMode) {
    setRole(nextRole)
    setMode(nextMode)
    setValues({})
    setErrors({})
    setVisiblePasswords({})
  }

  function updateField(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const validationErrors = validateForm(role, mode, values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) return

    setIsSubmitting(true)
    try {
      await submitAuthForm(role, mode, values)
      navigate(`/${role}/dashboard`)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-layout" aria-label="Account access">
        <aside className="welcome-panel">
          <div className="welcome-content">
            <a className="brand" href="/" aria-label="AdmitFlow home">
              <span className="brand-mark" aria-hidden="true">A</span>
              <span>AdmitFlow</span>
            </a>
            <div className="welcome-message">
              <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
              <h1>Make your next move count.</h1>
              <p className="welcome-copy">
                A simpler way for students and colleges to move forward together.
              </p>
            </div>
            <div className="welcome-foot">
              <span className="status-dot" aria-hidden="true" />
              A clearer path to what comes next
            </div>
          </div>
          <div className="panel-orbit orbit-one" aria-hidden="true" />
          <div className="panel-orbit orbit-two" aria-hidden="true" />
        </aside>

        <div className="form-panel">
          <div className="mobile-brand">
            <span className="brand-mark" aria-hidden="true">A</span>
            <span>AdmitFlow</span>
          </div>
          <div className="auth-form-wrap">
            <p className="eyebrow form-eyebrow">WELCOME TO ADMITFLOW</p>
            <h2>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
            <p className="form-intro">
              {mode === 'login'
                ? 'Sign in to pick up where you left off.'
                : 'A few details and you’re ready to get started.'}
            </p>

            <div className="role-selector" role="tablist" aria-label="Account type">
              {(['student', 'college'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={role === item}
                  className={role === item ? 'role-tab active' : 'role-tab'}
                  onClick={() => changeSelection(item, mode)}
                >
                  {item === 'student' ? 'Student' : 'College'}
                </button>
              ))}
            </div>

            <div className="mode-selector" aria-label="Account action">
              <button
                type="button"
                className={mode === 'login' ? 'mode-link active' : 'mode-link'}
                aria-pressed={mode === 'login'}
                onClick={() => changeSelection(role, 'login')}
              >
                Log in
              </button>
              <button
                type="button"
                className={mode === 'register' ? 'mode-link active' : 'mode-link'}
                aria-pressed={mode === 'register'}
                onClick={() => changeSelection(role, 'register')}
              >
                Register
              </button>
            </div>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              {fields.map((field) => {
                const isPassword = field.type === 'password'
                const inputType = isPassword && visiblePasswords[field.name] ? 'text' : field.type
                const errorId = `${field.name}-error`

                return (
                  <div className="field" key={field.name}>
                    <label htmlFor={field.name}>{field.label}</label>
                    <div className={isPassword ? 'input-shell password-shell' : 'input-shell'}>
                      <input
                        id={field.name}
                        name={field.name}
                        type={inputType}
                        value={values[field.name] ?? ''}
                        onChange={(event) => updateField(field.name, event.target.value)}
                        autoComplete={field.autoComplete}
                        placeholder={field.placeholder}
                        required
                        aria-invalid={Boolean(errors[field.name])}
                        aria-describedby={errors[field.name] ? errorId : undefined}
                        inputMode={field.type === 'tel' ? 'numeric' : undefined}
                      />
                      {isPassword && (
                        <button
                          className="password-toggle"
                          type="button"
                          onClick={() =>
                            setVisiblePasswords((current) => ({
                              ...current,
                              [field.name]: !current[field.name],
                            }))
                          }
                          aria-label={`${visiblePasswords[field.name] ? 'Hide' : 'Show'} ${field.label.toLowerCase()}`}
                        >
                          <EyeIcon visible={Boolean(visiblePasswords[field.name])} />
                        </button>
                      )}
                    </div>
                    {errors[field.name] && (
                      <p className="field-error" id={errorId} role="alert">
                        {errors[field.name]}
                      </p>
                    )}
                  </div>
                )
              })}

              <button className="submit-button" type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    {mode === 'login' ? 'Signing in...' : 'Creating account...'}
                  </>
                ) : mode === 'login' ? (
                  'Sign in'
                ) : (
                  'Create account'
                )}
              </button>
            </form>

            <p className="form-footer">
              {mode === 'login' ? 'New to AdmitFlow?' : 'Already have an account?'}{' '}
              <button
                type="button"
                className="text-action"
                onClick={() => changeSelection(role, mode === 'login' ? 'register' : 'login')}
              >
                {mode === 'login' ? 'Create an account' : 'Log in'}
              </button>
            </p>
          </div>
          <p className="legal-note">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </section>
    </main>
  )
}

function EyeIcon({ visible }: { visible: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {visible ? (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6a2 2 0 002.8 2.8" />
          <path d="M9.9 5.2A10.7 10.7 0 0112 5c5.4 0 9 5.4 9 7a8.6 8.6 0 01-2.2 3.2" />
          <path d="M6.2 6.2C4.1 7.6 3 10.2 3 12c0 1.6 3.6 7 9 7a9.7 9.7 0 003.2-.5" />
        </>
      ) : (
        <>
          <path d="M2.8 12s3.2-6 9.2-6 9.2 6 9.2 6-3.2 6-9.2 6-9.2-6-9.2-6z" />
          <circle cx="12" cy="12" r="2.5" />
        </>
      )}
    </svg>
  )
}
