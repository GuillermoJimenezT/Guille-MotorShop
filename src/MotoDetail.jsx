import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom' 
import { supabase } from './supabaseClient'
import { ArrowLeft, CheckCircle, AlertCircle, DollarSign, Tag } from 'lucide-react'

function MotoDetail() {
  const { id } = useParams()
  const navigate = useNavigate() 
  const [moto, setMoto] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMoto = async () => {
      const { data, error } = await supabase
        .from('motos')
        .select('*')
        .eq('id', id)
        .single()

      if (error) console.error('Error:', error)
      else setMoto(data)
      
      setLoading(false)
    }

    fetchMoto()
  }, [id])

  const handleSeparar = async () => {
    if (!moto) return
    if (moto.stock <= 0) return alert("Lo sentimos, no hay stock disponible.")

    const nombre = prompt("Por favor, ingresa tu nombre completo para la reserva:")
    if (!nombre) return 

    const telefono = prompt("Ingresa tu número de teléfono para contactarte:")
    if (!telefono) return

    const confirmar = window.confirm(`¿Confirmas la reserva para ${nombre} por $${moto.precio.toLocaleString()}?`)
    if (!confirmar) return

    const { error } = await supabase
      .from('ventas')
      .insert([
        { 
          moto_id: moto.id, 
          cantidad: 1, 
          total_venta: moto.precio,
          cliente_nombre: nombre,
          cliente_telefono: telefono
        }
      ])

    if (error) {
      alert('Error al intentar separar: ' + error.message)
    } else {
      alert('¡Felicidades! Moto separada. El sistema ha actualizado el inventario.')
      navigate('/')
    }
  }

  if (loading) return <div className="container"><p>Cargando especificaciones...</p></div>
  if (!moto) return <div className="container"><p>Moto no encontrada.</p></div>

  return (
    <div className="container">
      <Link to="/" className="btn-back">
        <ArrowLeft size={20} /> Volver al catálogo
      </Link>

      <div className="detail-grid">
        <div className="detail-image-container">
            <img src={moto.imagen_url} alt={moto.modelo} className="detail-img" />
        </div>

        <div className="detail-info">
          <h1 className="detail-title">{moto.modelo}</h1>
          
          <div className="detail-price-box">
            <DollarSign size={28} className="icon-accent" />
            <span className="detail-price">${moto.precio.toLocaleString()}</span>
          </div>

          <div className="detail-specs">
            <h3>Especificaciones y Descripción</h3>
            <p className="detail-description">
              {moto.descripcion || "Sin descripción disponible para este modelo."}
            </p>
          </div>

          <div className={`stock-badge ${moto.stock > 0 ? 'available' : 'out-of-stock'}`}>
            {moto.stock > 0 ? (
              <>
                <CheckCircle size={20} /> Disponible: {moto.stock} unidades
              </>
            ) : (
              <>
                <AlertCircle size={20} /> Agotado
              </>
            )}
          </div>

          <div className="detail-actions">
            <button 
              className="btn-primary-large" 
              onClick={handleSeparar}
              disabled={moto.stock <= 0}
              style={{ opacity: moto.stock <= 0 ? 0.5 : 1, cursor: moto.stock <= 0 ? 'not-allowed' : 'pointer' }}
            >
              <Tag size={20} /> {moto.stock > 0 ? 'Separar Ahora' : 'Agotada'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MotoDetail