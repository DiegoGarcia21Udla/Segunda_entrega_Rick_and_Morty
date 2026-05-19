import React from 'react'
import './footer.css'

const Footer = () => {
  return (

    <footer className='footer'>

      <div className='footer-content'>

        <h3>Rick and Morty API</h3>

        <p>
          Proyecto desarrollado en React consumiendo una API REST pública.
        </p>

        <p>
          Universidad de la Amazonia - Ingeniería de Sistemas
        </p>

        <p className='copy'>
          © 2026 Todos los derechos reservados
        </p>

      </div>

    </footer>

  )
}

export default Footer