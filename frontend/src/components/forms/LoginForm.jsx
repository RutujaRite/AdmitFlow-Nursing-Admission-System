import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../common/Button'
import Input from '../common/Input'
import { submitAuthForm } from '../../features/authentication/authService'
import { AUTH_FIELDS, validateAuthForm } from '../../features/authentication/authValidation'
// collects the form fields validates them and submit them 
export default function LoginForm({ role, mode, onSubmittingChange }) {
  const [values, setValues] = useState({})
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const navigate = useNavigate()
  const fields = AUTH_FIELDS[role][mode]

  function updateField(name, value) {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSubmitError('')
  }

  // Validate before the service call; route only after the request succeeds.
  async function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validateAuthForm(role, mode, values)
    setErrors(validationErrors)
    setSubmitError('')
    if (Object.keys(validationErrors).length > 0) return

    setIsSubmitting(true)
    onSubmittingChange(true)
    try {
      await submitAuthForm(role, mode, values)
      navigate(`/${role}/dashboard`)
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'We could not complete your request. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
      onSubmittingChange(false)
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      {fields.map((field) => (
        <Input
          key={field.name}
          id={field.name}
          label={field.label}
          type={field.type}
          autoComplete={field.autoComplete}
          placeholder={field.placeholder}
          inputMode={field.type === 'tel' ? 'numeric' : undefined}
          value={values[field.name] || ''}
          onChange={(event) => updateField(field.name, event.target.value)}
          error={errors[field.name]}
        />
      ))}
      {submitError && <p className="submit-error" role="alert">{submitError}</p>}
      <Button
        className="submit-button"
        type="submit"
        loading={isSubmitting}
        loadingLabel={mode === 'login' ? 'Signing in...' : 'Creating account...'}
      >
        {mode === 'login' ? 'Sign in' : 'Create account'}
      </Button>
    </form>
  )
}
