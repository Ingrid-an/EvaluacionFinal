import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login, register } from '../services/api'

export default function Login() {
  const [modo, setModo] = useState('login')   // 'login' | 'register'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)
  const navigate = useNavigate()

  const enviar = async (e) => {
    e.preventDefault()
    setError(''); setCargando(true)
    try {
      const fn = modo === 'login' ? login : register
      // .trim() evita que un espacio del autocompletado rompa el login
      const { data } = await fn(username.trim(), password.trim())
      localStorage.setItem('token', data.token)
      localStorage.setItem('username', data.username)
      navigate('/estudiantes')
    } catch (err) {
      setError(err.response?.data?.error || 'Ocurrio un error')
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={enviar}>
        <h1 className="auth-logo">UNCP<span>·</span>Estudiantes</h1>
        <p className="auth-sub">{modo === 'login' ? 'Inicia sesion' : 'Crea tu cuenta'}</p>

        {error && <div className="alerta">{error}</div>}

        <label>Usuario</label>
        <input value={username} onChange={e => setUsername(e.target.value)}
               placeholder="Usuario" required />

        <label>Contrasena</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)}
               placeholder="Contrasena" required />

        <button className="btn-primary" disabled={cargando}>
          {cargando ? 'Procesando...' : (modo === 'login' ? 'Ingresar' : 'Registrarme')}
        </button>

        <p className="auth-toggle">
          {modo === 'login' ? 'No tienes cuenta?' : 'Ya tienes cuenta?'}{' '}
          <span onClick={() => { setModo(modo === 'login' ? 'register' : 'login'); setError('') }}>
            {modo === 'login' ? 'Registrate' : 'Inicia sesion'}
          </span>
        </p>
        {modo === 'login' && <p className="auth-hint">Prueba: admin / admin123</p>}
      </form>
    </div>
  )
}
