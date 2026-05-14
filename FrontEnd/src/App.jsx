import { useState, useEffect } from 'react';
import './App.css';
import { Edit2, Trash2, Save, UserPlus, Monitor, Phone, AlertCircle, CheckCircle, Smartphone } from 'lucide-react';

function App() {
  const [clientes, setClientes] = useState([]);
  const [editando, setEditando] = useState(null); // ID del cliente en edición

  // Al cargar la página, pedimos todos los clientes
  useEffect(() => {
    fetch('http://localhost:3000/clientes')
      .then(res => res.json())
      .then(data => setClientes(data))
      .catch(error => console.error('Error al cargar clientes:', error));
  }, []);

  // Eliminar cliente
  const eliminarCliente = async (id) => {
    try {
      await fetch(`http://localhost:3000/clientes/${id}`, { method: 'DELETE' });
      setClientes(clientes.filter(c => c.id !== id));
    } catch (error) {
      console.error('Error al eliminar cliente:', error);
    }
  };

  // Actualizar cliente
  const actualizarCliente = async (id, clienteActualizado) => {
    try {
      await fetch(`http://localhost:3000/clientes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clienteActualizado),
      });

      // refrescar lista
      const res = await fetch('http://localhost:3000/clientes');
      const data = await res.json();
      setClientes(data);
      setEditando(null); // salir del modo edición
    } catch (error) {
      console.error('Error al actualizar cliente:', error);
    }
  };

  return (
    <div className="text-center mb-5">
      <h1 className="display-2 fw-bolder text-primary mb-4">Romero Labs</h1>
      <p className="text-muted text-uppercase tracking-widest small">Panel de Gestión de Servicios</p>
            <div className="alert alert-info d-flex align-items-center mb-4" role="alert">
      </div>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="h4 mb-0">Listado de Servicios Activos</h2>
        <span className="badge bg-primary">{ clientes.length } Clientes</span>
      </div>
      <table className="table table-striped table-hover rounded-3 overflow-hidden" style={{backgroundColor: '#f8f9fa'}}>
        <thead className="table-light">
          <tr>
            <th className="fw-bold">Nombre</th>
            <th className="fw-bold">Teléfono</th>
            <th className="fw-bold">Equipo</th>
            <th className="fw-bold">Problema</th>
            <th className="fw-bold">Estado</th>
            <th className="fw-bold">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map(c => (
            <tr key={c.id}>
              <td>
                {editando === c.id ? (
                  <input defaultValue={c.nombre} id="nombre" className="form-control form-control-sm" />
                ) : <strong>{c.nombre}</strong>}
              </td>
              <td>
                {editando === c.id ? (
                  <input defaultValue={c.telefono} id="telefono" className="form-control form-control-sm" />
                ) : (
                  <div className="d-flex align-items-center">
                    <Phone size={18} className="me-2 text-muted" />
                    {c.telefono}
                  </div>
                )}
              </td>
              <td>
                {editando === c.id ? (
                  <input defaultValue={c.equipo} id="equipo" className="form-control form-control-sm" />
                ) : <span className="badge bg-info text-dark">{c.equipo}</span>}
              </td>
              <td>
                {editando === c.id ? (
                  <input defaultValue={c.problema} id="problema" className="form-control form-control-sm" />
                ) : c.problema}
              </td>
              <td>
                {editando === c.id ? (
                  <input defaultValue={c.estado} id="estado" className="form-control form-control-sm" />
                ) : (
                  c.estado === 'Pendiente' ? (
                    <span className="badge bg-warning text-dark">{c.estado}</span>
                  ) : (
                    <span className="badge bg-primary">{c.estado}</span>
                  )
                )}
              </td>
              <td>
                {editando === c.id ? (
                  <button className="btn btn-sm btn-success" onClick={() => {
                    const clienteActualizado = {
                      nombre: document.getElementById('nombre').value,
                      telefono: document.getElementById('telefono').value,
                      equipo: document.getElementById('equipo').value,
                      problema: document.getElementById('problema').value,
                      estado: document.getElementById('estado').value,
                    };
                    actualizarCliente(c.id, clienteActualizado);
                  }}>
                    <Save size={16} className="me-1" /> Guardar
                  </button>
                ) : (
                  <div className="d-flex gap-2">
                    <button className="btn btn-sm btn-outline-primary" onClick={() => setEditando(c.id)}>
                      <Edit2 size={16} />
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => eliminarCliente(c.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Formulario para agregar cliente */}
      <form onSubmit={async (e) => {
        e.preventDefault();
        const nuevoCliente = {
          nombre: e.target.nombre.value,
          telefono: e.target.telefono.value,
          equipo: e.target.equipo.value,
          problema: e.target.problema.value,
          estado: e.target.estado.value,
        };

        try {
          await fetch('http://localhost:3000/clientes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(nuevoCliente),
          });

          const res = await fetch('http://localhost:3000/clientes');
          const data = await res.json();
          setClientes(data);
          e.target.reset();
        } catch (error) {
          console.error('Error al agregar cliente:', error);
        }
      }}>
        <div className="bg-dark text-white p-3 rounded-top">
          <h2 className="h5 mb-0"><UserPlus className="me-2" size={18} />Registrar Nuevo Servicio</h2>
        </div>
        <div className="card-body">
          <div className="mb-3">
            <label className="form-label text-uppercase small text-muted">Nombre del Cliente</label>
            <input name="nombre" className="form-control" placeholder="Juan Pérez" />
          </div>

          <div className="mb-3">
            <label className="form-label text-uppercase small text-muted">Teléfono de Contacto</label>
            <input name="telefono" className="form-control" placeholder="357..." />
          </div>

          <div className="mb-3">
            <label className="form-label text-uppercase small text-muted">Equipo / Dispositivo</label>
            <input name="equipo" className="form-control" placeholder="Notebook, PC..." />
          </div>

          <div className="mb-3">
            <label className="form-label text-uppercase small text-muted">Descripción del Problema</label>
            <input name="problema" className="form-control" placeholder="¿Qué falla presenta?" />
          </div>

          <div className="mb-3">
            <label className="form-label text-uppercase small text-muted">Estado Inicial</label>
            <input name="estado" className="form-control" placeholder="Pendiente" />
          </div>
          <button type="submit" className="btn btn-primary btn-lg w-100 rounded-pill">Guardar Cliente</button>
        </div>
      </form>
    </div>
  );
}

export default App;
