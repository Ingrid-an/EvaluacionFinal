import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getStudents, createStudent, updateStudent, deleteStudent } from '../services/api'

const VACIO = { codigo: '', dni: '', nombres: '', apellidos: '', correo: '', carrera: '' }

export default function Estudiantes() {
  const [lista, setLista] = useState([])
  const [form, setForm] = useState(VACIO)
  const [editId, setEditId] = useState(null)
  const [error, setError] = useState('')
  const [exito, setExito] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const navigate = useNavigate()
  const username = localStorage.getItem('username')

  const cargar = async () => {
    try { const { data } = await getStudents(); setLista(data) }
    catch { setError('No se pudo cargar la lista') }
  }
  useEffect(() => { cargar() }, [])

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // Filtro en vivo del buscador (nombres, apellidos, codigo, dni y carrera)
  const termino = busqueda.trim().toLowerCase()
  const listaFiltrada = termino === '' ? lista : lista.filter(e =>
    [e.nombres, e.apellidos, e.codigo, e.dni, e.carrera]
      .some(campo => (campo || '').toLowerCase().includes(termino))
  )

  const enviar = async (e) => {
    e.preventDefault(); setError('')
    try {
      if (editId) await updateStudent(editId, form)
      else await createStudent(form)
      setForm(VACIO); setEditId(null); cargar()
      setExito(editId ? 'Estudiante actualizado correctamente' : 'Estudiante registrado correctamente')
      setTimeout(() => setExito(''), 3000)
    } catch (err) {
      const d = err.response?.data
      setError(typeof d === 'object' ? Object.values(d).join(' · ') : 'Error al guardar')
    }
  }

  const editar = (est) => { setForm(est); setEditId(est.id); window.scrollTo(0, 0) }

  const borrar = async (id) => {
    if (!confirm('Eliminar este estudiante?')) return
    await deleteStudent(id); cargar()
  }

  const salir = () => {
    localStorage.removeItem('token'); localStorage.removeItem('username')
    navigate('/login')
  }

  return (
    <div className="page">
      <header className="topbar">
        <h1 className="logo">UNCP<span>·</span>Estudiantes</h1>
        <div className="user-box">
          <span>Hola, {username}</span>
          <button className="btn-ghost" onClick={salir}>Salir</button>
        </div>
      </header>

      <main className="container">
        <section className="card form-card">
          <h2>{editId ? 'Editar estudiante' : 'Registrar estudiante'}</h2>
          {error && <div className="alerta">{error}</div>}
          {exito && <div className="exito-msg">{exito}</div>}
          <form onSubmit={enviar} className="grid-form">
            <div><label>Codigo</label>
              <input name="codigo" value={form.codigo} onChange={cambiar} required /></div>
            <div><label>DNI</label>
              <input name="dni" value={form.dni} onChange={cambiar} maxLength={8} required /></div>
            <div><label>Nombres</label>
              <input name="nombres" value={form.nombres} onChange={cambiar} required /></div>
            <div><label>Apellidos</label>
              <input name="apellidos" value={form.apellidos} onChange={cambiar} required /></div>
            <div><label>Correo electronico</label>
              <input type="email" name="correo" value={form.correo} onChange={cambiar} required /></div>
            <div><label>Carrera profesional</label>
              <input name="carrera" value={form.carrera} onChange={cambiar} required /></div>
            <div className="form-actions">
              <button className="btn-primary">{editId ? 'Actualizar' : 'Registrar'}</button>
              {editId && <button type="button" className="btn-ghost"
                onClick={() => { setForm(VACIO); setEditId(null) }}>Cancelar</button>}
            </div>
          </form>
        </section>

        <section className="card">
          <h2>Lista de estudiantes ({listaFiltrada.length})</h2>
          <input
            className="buscador"
            placeholder="Buscar por nombre, codigo, DNI o carrera..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
          />
          <div className="tabla-scroll">
            <table>
              <thead>
                <tr>
                  <th>Codigo</th><th>DNI</th><th>Nombres</th><th>Apellidos</th>
                  <th>Correo</th><th>Carrera</th><th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {listaFiltrada.length === 0 && (
                  <tr><td colSpan="7" className="vacio">Sin estudiantes registrados</td></tr>
                )}
                {listaFiltrada.map(e => (
                  <tr key={e.id}>
                    <td>{e.codigo}</td><td>{e.dni}</td><td>{e.nombres}</td>
                    <td>{e.apellidos}</td><td>{e.correo}</td><td>{e.carrera}</td>
                    <td className="acciones">
                      <button className="btn-mini editar" onClick={() => editar(e)}>Editar</button>
                      <button className="btn-mini borrar" onClick={() => borrar(e.id)}>Eliminar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}
