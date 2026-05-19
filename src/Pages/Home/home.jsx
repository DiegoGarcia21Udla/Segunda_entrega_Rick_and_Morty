import React from 'react'
import './home.css'

const Home = () => {
  return (

    <main className='home-page'>

      <section className='home-content'>

        <h2>Bienvenido al universo de Rick and Morty</h2>

        <p>
          Aplicación web desarrollada en React consumiendo la API pública
          de Rick and Morty.
        </p>

        <p>
          Explora personajes, especies y navega entre diferentes vistas
          utilizando React Router DOM.
        </p>

        <img
          src='https://wallpapercave.com/wp/wp1822728.jpg'
          alt='Rick and Morty'
        />

      </section>

    </main>

  )
}

export default Home