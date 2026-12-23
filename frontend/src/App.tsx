import { Navigate, Route, Routes } from 'react-router-dom'
import AuthPage from './features/auth/AuthPage'

function Dashboard({ audience }: { audience: 'Student' | 'College' }) {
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

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="/student/dashboard" element={<Dashboard audience="Student" />} />
      <Route path="/college/dashboard" element={<Dashboard audience="College" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
