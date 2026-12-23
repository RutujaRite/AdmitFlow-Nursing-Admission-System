import { Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from '../pages/Dashboard/Dashboard'
import Login from '../pages/Login/Login'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/student/dashboard" element={<Dashboard audience="Student" />} />
      <Route path="/college/dashboard" element={<Dashboard audience="College" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
