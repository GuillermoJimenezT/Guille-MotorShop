import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import { PlusCircle, ShoppingCart, Package } from 'lucide-react'

function Panel() {
  const [motos, setMotos] = useState([])
  const [ventas, setVentas] = useState([])
  const [recargar, setRecargar] = useState(0)
  
  const [tabActiva, setTabActiva] = useState('venta')

  const [seleccion, setSeleccion] = useState('')
  const [cantidad, setCantidad] = useState(1)
  const [clienteNombre, setClienteNombre] = useState('')
  const [clienteTelefono, setClienteTelefono] = useState('')

  const [newModelo, setNewModelo] = useState('')
  const [newPrecio, setNewPrecio] = useState('')
  const [newStock, setNewStock] = useState('')
  const [newImg, setNewImg] = useState('')
  const [newDesc, setNewDesc] = useState('')

  useEffect(() => {
    const cargarDatos = async () => {
      const { data: dataMotos } = await supabase.from('motos').select('*').order('id', { ascending: true })
      if (dataMotos) setMotos(dataMotos)

      const { data: dataVentas } = await supabase
        .from('ventas')
        .select(`
          id, quantidade:cantidad, total_venta, fecha, cliente_nombre, cliente_telefono,
          motos ( modelo )
        `) 
        .select(`*, motos(modelo)`)
        .order('fecha', { ascending: false })
      
      if (dataVentas) setVentas(dataVentas)
    }
    cargarDatos()
  }, [recargar])

  const registrarVenta = async (e) => {
    e.preventDefault()
    if (!seleccion) return alert("Selecciona una moto")
    const motoActual = motos.find(m => m.id === parseInt(seleccion))
    if (!motoActual) return 
    if (motoActual.stock < cantidad) return alert("Sin stock suficiente")

    const total = motoActual.precio * cantidad

    const { error } = await supabase.from('ventas').insert([{ 
      moto_id: parseInt(seleccion), 
      cantidad: cantidad, 
      total_venta: total,
      cliente_nombre: clienteNombre || 'Venta en Local',
      cliente_telefono: clienteTelefono || 'N/A'
    }])

    if (error) alert('Error: ' + error.message)
    else {
      alert('¡Venta registrada!')
      setClienteNombre(''); setClienteTelefono(''); setCantidad(1); setSeleccion('')
      setRecargar(prev => prev + 1)
    }
  }

  const crearMoto = async (e) => {
    e.preventDefault()
    if (!newModelo || !newPrecio || !newStock) return alert("Llena los campos obligatorios")

    const { error } = await supabase.from('motos').insert([{
      modelo: newModelo,
      precio: parseFloat(newPrecio),
      stock: parseInt(newStock),
      imagen_url: newImg || null,
      descripcion: newDesc || null
    }])

    if (error) {
      alert('Error al crear moto: ' + error.message)
    } else {
      alert('¡Moto agregada al inventario!')
      setNewModelo(''); setNewPrecio(''); setNewStock(''); setNewImg(''); setNewDesc('')
      setRecargar(prev => prev + 1)
    }
  }

  return (
    <div className="panel-container">
      <div className="form-section">
        
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
          <button 
            onClick={() => setTabActiva('venta')}
            className="btn-admin"
            style={{ background: tabActiva === 'venta' ? '#3b82f6' : '#333', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
          >
            <ShoppingCart size={18} /> Registrar Venta
          </button>
          <button 
            onClick={() => setTabActiva('crear')}
            className="btn-admin"
            style={{ background: tabActiva === 'crear' ? '#10b981' : '#333', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
          >
            <Package size={18} /> Agregar Moto
          </button>
        </div>

        {tabActiva === 'venta' && (
          <form onSubmit={registrarVenta} className="admin-form">
            <h3>Nueva Venta</h3>
            <label>Moto:</label>
            <select value={seleccion} onChange={(e) => setSeleccion(e.target.value)} required>
              <option value="">-- Seleccionar --</option>
              {motos.map(m => (
                <option key={m.id} value={m.id}>
                  {m.modelo} (Stock: {m.stock})
                </option>
              ))}
            </select>
            <label>Cantidad:</label>
            <input type="number" min="1" value={cantidad} onChange={(e) => setCantidad(e.target.value)} />
            <label>Cliente:</label>
            <input type="text" placeholder="Nombre" value={clienteNombre} onChange={(e) => setClienteNombre(e.target.value)} />
            <input type="text" placeholder="Teléfono" value={clienteTelefono} onChange={(e) => setClienteTelefono(e.target.value)} />
            <button type="submit" className="btn-admin">Confirmar Venta</button>
          </form>
        )}

        {tabActiva === 'crear' && (
          <form onSubmit={crearMoto} className="admin-form" style={{ borderLeft: '4px solid #10b981' }}>
            <h3>Ingresar Nuevo Modelo</h3>
            <label>Modelo:</label>
            <input type="text" placeholder="Ej: Yamaha MT-03" value={newModelo} onChange={(e) => setNewModelo(e.target.value)} required />
            
            <div style={{ display: 'flex', gap: '10px' }}>
              <div style={{ flex: 1 }}>
                <label>Precio:</label>
                <input type="number" placeholder="0" value={newPrecio} onChange={(e) => setNewPrecio(e.target.value)} required />
              </div>
              <div style={{ width: '80px' }}>
                <label>Stock:</label>
                <input type="number" placeholder="1" value={newStock} onChange={(e) => setNewStock(e.target.value)} required />
              </div>
            </div>

            <label>URL Imagen:</label>
            <input type="text" placeholder="https://..." value={newImg} onChange={(e) => setNewImg(e.target.value)} />
            
            <label>Descripción:</label>
            <textarea 
              rows="3" 
              placeholder="Detalles de la moto..." 
              value={newDesc} 
              onChange={(e) => setNewDesc(e.target.value)}
              style={{ background: '#111', border: '1px solid #444', color: 'white', padding: '10px', borderRadius: '6px' }}
            />
            
            <button type="submit" className="btn-admin" style={{ background: '#10b981' }}>
              <PlusCircle size={18} /> Guardar Moto
            </button>
          </form>
        )}
      </div>

      <div className="history-section">
        <h3>Historial de Ventas</h3>
        <table className="table-ventas">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Modelo</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {ventas.map(v => (
              <tr key={v.id}>
                <td>{v.id}</td>
                <td>
                  <div style={{ fontWeight: '600', color: 'white' }}>{v.cliente_nombre || 'Local'}</div>
                  <div style={{ fontSize: '0.85rem', color: '#888' }}>{v.cliente_telefono}</div>
                </td>
                <td>{v.motos?.modelo || 'Borrado'}</td> 
                <td style={{ color: '#10b981', fontWeight: 'bold' }}>${v.total_venta.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Panel