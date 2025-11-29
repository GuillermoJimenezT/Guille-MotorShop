import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import { Link } from 'react-router-dom'

function Home() {
  const [motos, setMotos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMotos = async () => {
      const { data, error } = await supabase
        .from('motos')
        .select('*')
      
      if (error) console.log('error', error)
      else setMotos(data)
      
      setLoading(false)
    }

    fetchMotos()
  }, [])

  if (loading) return <p>Cargando catálogo...</p>

  return (
    <div>
      <h2>Catálogo de Motos</h2>
      <div className="grid-motos">
        {motos.map((moto) => (
          <div key={moto.id} className="card">
            {moto.imagen_url ? (
              <img src={moto.imagen_url} alt={moto.modelo} className="moto-img" />
            ) : (
              <div className="placeholder-img">Sin Foto</div>
            )}
            <div className="card-body">
              <h3>{moto.modelo}</h3>
              <p className="price">${moto.precio.toLocaleString()}</p>
              <p className="stock">Disponibles: {moto.stock}</p>
              <Link to={`/moto/${moto.id}`} className="btn-buy" style={{ textAlign: 'center', textDecoration: 'none', display: 'block' }}>
               Ver Detalles
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home