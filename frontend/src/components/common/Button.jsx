import Loader from './Loader'

export default function Button({
  children,
  className = '',
  loading = false,
  loadingLabel,
  disabled = false,
  type = 'button',
  ...props
}) {
  return (
    <button
      className={`button ${className}`.trim()}
      type={type}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? <Loader label={loadingLabel || children} /> : children}
    </button>
  )
}
