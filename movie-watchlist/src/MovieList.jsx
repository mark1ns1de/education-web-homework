import MovieCard from './MovieCard.jsx'

export default function MovieList({ movies, onToggleWatched }) {
  if (movies.length === 0) {
    return <p className="empty">Список порожній. Додайте перший фільм.</p>
  }

  return (
    <ul className="movie-list">
      {movies.map(({ id, title, genre, watched }) => (
        <li key={id}>
          <MovieCard
            title={title}
            genre={genre}
            watched={watched}
            onToggleWatched={() => onToggleWatched(id)}
          />
        </li>
      ))}
    </ul>
  )
}
