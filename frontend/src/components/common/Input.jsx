import { useState } from 'react'

function EyeIcon({ visible }) {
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

export default function Input({ id, label, type = 'text', error, className = '', ...props }) {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const isPassword = type === 'password'
  const errorId = `${id}-error`

  return (
    <div className={`field ${className}`.trim()}>
      <label htmlFor={id}>{label}</label>
      <div className={`input-shell${isPassword ? ' password-shell' : ''}`}>
        <input
          id={id}
          name={id}
          type={isPassword && passwordVisible ? 'text' : type}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...props}
        />
        {isPassword && (
          <button
            className="password-toggle"
            type="button"
            aria-label={`${passwordVisible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
            onClick={() => setPasswordVisible((visible) => !visible)}
          >
            <EyeIcon visible={passwordVisible} />
          </button>
        )}
      </div>
      {error && <p className="field-error" id={errorId} role="alert">{error}</p>}
    </div>
  )
}
