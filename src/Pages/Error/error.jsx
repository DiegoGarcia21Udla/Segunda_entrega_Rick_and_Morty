import React from 'react'
import './Error.css'

const Error = () => {
  return (

    <main className='error'>

      <section className='error-container'>

        <h2>404</h2>

        <h3>Página no encontrada</h3>

        <p>
          La ruta que intentas visitar no existe
          dentro de esta aplicación.
        </p>

      </section>

    </main>

  )
}

export default Error