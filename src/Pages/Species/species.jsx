import React, { useEffect, useState } from 'react'
import './species.css'

const Species = () => {
  const [characters, setCharacters] = useState([])
  const [species, setSpecies] = useState('All')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [selectedCharacter, setSelectedCharacter] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(false)

    let url = `https://rickandmortyapi.com/api/character?page=${page}`

    if (species !== 'All') {
      url = `https://rickandmortyapi.com/api/character?page=${page}&species=${species}`
    }

    fetch(url)
      .then(response => {
        if (!response.ok) {
          throw new Error('Error al consultar la API')
        }

        return response.json()
      })
      .then(data => {
        setCharacters(data.results)
        setTotalPages(data.info.pages)
        setLoading(false)
      })
      .catch(error => {
        console.log(error)
        setCharacters([])
        setError(true)
        setLoading(false)
      })
  }, [page, species])

  const filterSpecies = (selectedSpecies) => {
    setSpecies(selectedSpecies)
    setPage(1)
  }

  const previousPage = () => {
    if (page > 1) {
      setPage(page - 1)
    }
  }

  const nextPage = () => {
    if (page < totalPages) {
      setPage(page + 1)
    }
  }

  const openModal = (character) => {
    setSelectedCharacter(character)
  }

  const closeModal = () => {
    setSelectedCharacter(null)
  }

  if (loading) {
    return (
      <p className='loading'>
        Cargando personajes...
      </p>
    )
  }

  return (
    <main className='species-page'>
      <h2>Filtrar por especies</h2>

      <div className='buttons-container'>
        <button onClick={() => filterSpecies('All')}>
          Todos
        </button>

        <button onClick={() => filterSpecies('Human')}>
          Human
        </button>

        <button onClick={() => filterSpecies('Alien')}>
          Alien
        </button>

        <button onClick={() => filterSpecies('Robot')}>
          Robot
        </button>
      </div>

      {
        error &&
        <p className='not-found'>
          No se encontraron personajes.
        </p>
      }

      <div className='species-grid'>
        {
          characters.map(character => (
            <article className='species-card' key={character.id}>
              <img
                src={character.image}
                alt={character.name}
                onClick={() => openModal(character)}
              />

              <div className='species-info'>
                <h3>{character.name}</h3>

                <p>
                  <strong>Especie:</strong> {character.species}
                </p>

                <p>
                  <strong>Estado:</strong> {character.status}
                </p>

                <p>
                  <strong>Género:</strong> {character.gender}
                </p>
              </div>
            </article>
          ))
        }
      </div>

      {
        !error &&
        <div className='pagination'>
          <button
            disabled={page === 1}
            onClick={previousPage}
          >
            Anterior
          </button>

          <span>
            Página {page} de {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={nextPage}
          >
            Siguiente
          </button>
        </div>
      }

      {
        selectedCharacter &&
        <div className='modal' onClick={closeModal}>
          <div className='modal-content' onClick={(e) => e.stopPropagation()}>
            <button className='modal-close' onClick={closeModal}>
              ×
            </button>

            <img
              src={selectedCharacter.image}
              alt={selectedCharacter.name}
            />

            <div className='modal-info'>
              <h3>{selectedCharacter.name}</h3>
              <p><strong>Especie:</strong> {selectedCharacter.species}</p>
              <p><strong>Estado:</strong> {selectedCharacter.status}</p>
              <p><strong>Género:</strong> {selectedCharacter.gender}</p>
            </div>
          </div>
        </div>
      }
    </main>
  )
}

export default Species