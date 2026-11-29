import { useEffect, useState } from 'react'
import MovieList from './MovieList.jsx'
import './App.css'

const storageKey = 'education-movie-watchlist'

function loadMovies() {
  try {
    const savedMovies = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    if (!Array.isArray(savedMovies)) return []

    return savedMovies.filter((movie) =>
      typeof movie?.id === 'string' &&
      typeof movie.title === 'string' &&
      typeof movie.genre === 'string' &&
      typeof movie.watched === 'boolean',
    )
  } catch {
    return []
  }
}

export default function App() {
  const [movies, setMovies] = useState(loadMovies)
  const [title, setTitle] = useState('')
  const [genre, setGenre] = useState('')
  const [formError, setFormError] = useState('')
  const [storageError, setStorageError] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(movies))
      setStorageError(false)
    } catch {
      setStorageError(true)
    }
  }, [movies])

  function addMovie(event) {
    event.preventDefault()

    const cleanTitle = title.trim()
    const cleanGenre = genre.trim()
    if (!cleanTitle || !cleanGenre) {
      setFormError('Введіть назву та жанр фільму.')
      return
    }

    const movie = {
      id: crypto.randomUUID(),
      title: cleanTitle,
      genre: cleanGenre,
      watched: false,
    }

    setMovies((current) => [...current, movie])
    setTitle('')
    setGenre('')
    setFormError('')
  }

  function toggleWatched(id) {
    setMovies((current) => current.map((movie) =>
      movie.id === id ? { ...movie, watched: !movie.watched } : movie,
    ))
  }

  const watchedCount = movies.filter((movie) => movie.watched).length

  return (
    <main className="layout">
      <h1>Movie Watchlist</h1>

      <form className="add-form" onSubmit={addMovie}>
        <label>
          Назва фільму
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Наприклад, Дюна"
            required
          />
        </label>
        <label>
          Жанр
          <input
            value={genre}
            onChange={(event) => setGenre(event.target.value)}
            placeholder="Наприклад, фантастика"
            required
          />
        </label>
        <button type="submit">Додати фільм</button>
        {formError && <p className="message" role="alert">{formError}</p>}
      </form>

      {storageError && (
        <p className="message" role="alert">
          Не вдалося зберегти список у браузері.
        </p>
      )}

      <section aria-labelledby="movies-heading">
        <h2 id="movies-heading">Мій список</h2>
        <div className="totals" role="status">
          <p>Переглянуто <strong>{watchedCount}</strong></p>
          <p>Непереглянуто <strong>{movies.length - watchedCount}</strong></p>
        </div>
        <MovieList movies={movies} onToggleWatched={toggleWatched} />
      </section>
    </main>
  )
}
