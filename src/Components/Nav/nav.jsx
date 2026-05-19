import React from 'react'
import { Link } from 'react-router-dom'
import './nav.css'

const Nav = () => {
  return (

    <nav className='nav'>

      <ul>

        <li>
          <Link to='/'>
            Inicio
          </Link>
        </li>

        <li>
          <Link to='/characters'>
            Personajes
          </Link>
        </li>

        <li>
          <Link to='/species'>
            Filtrar especies
          </Link>
        </li>

      </ul>

    </nav>
  )
}

export default Nav