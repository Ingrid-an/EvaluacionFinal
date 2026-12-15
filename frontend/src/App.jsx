import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Estudiantes from './pages/Estudiantes.jsx'

// Ruta protegida: si no hay token, manda al login
function PrivateRoute({ children }) {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to="/login" />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/estudiantes" element={
        <PrivateRoute><Estudiantes /></PrivateRoute>
      } />
      <Route path="*" element={<Navigate to="/estudiantes" />} />
    </Routes>
  )
}
