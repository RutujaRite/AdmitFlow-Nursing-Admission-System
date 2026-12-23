import './Dashboard.css'

export default function Dashboard({ audience }) {
  return (
    <main className="dashboard-page">
      <section className="dashboard-card">
        <span className="brand-mark" aria-hidden="true">A</span>
        <p className="eyebrow">ADMITFLOW</p>
        <h1>{audience} dashboard</h1>
        <p>Your account is ready. This dashboard is a placeholder for now.</p>
      </section>
    </main>
  )
}
