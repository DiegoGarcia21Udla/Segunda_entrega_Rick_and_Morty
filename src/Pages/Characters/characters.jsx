import React, { useEffect, useState } from 'react'
import './characters.css'

const Characters = () => {
  const [characters, setCharacters] = useState([])
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [selectedCharacter, setSelectedCharacter] = useState(null)

  useEffect(() => {
    setLoading(true)
    setError(false)

    fetch(`https://rickandmortyapi.com/api/character?page=${page}`)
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
        setError(true)
        setLoading(false)
      })
  }, [page])

  const filteredCharacters = characters.filter(character =>
    character.name.toLowerCase().includes(search.toLowerCase())
  )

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
      <div className='loader-container'>
        <div className='loader'></div>
        <p>Cargando personajes...</p>
      </div>
    )
  }

  if (error) {
    return (
      <p className='mensaje error-texto'>
        Error al cargar personajes.
      </p>
    )
  }

  return (
    <main className='characters-page'>
      <section>
        <h2>Todos los personajes</h2>

        <div className='search-container'>
          <input
            type='text'
            placeholder='Buscar personaje...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {
          filteredCharacters.length === 0 &&
          <p className='not-found'>No se encontraron personajes.</p>
        }

        <div className='characters-grid'>
          {
            filteredCharacters.map(character => (
              <article className='character-card' key={character.id}>
                <img
                  src={character.image}
                  alt={character.name}
                  onClick={() => openModal(character)}
                />

                <div className='character-info'>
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
      </section>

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

export default Characters