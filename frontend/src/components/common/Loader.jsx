export default function Loader({ label = 'Loading' }) {
  return (
    <span className="loading-content">
      <span className="spinner" aria-hidden="true" />
      <span>{label}</span>
    </span>
  )
}
