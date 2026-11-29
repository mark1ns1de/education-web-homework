export default function MovieCard({ title, genre, watched, onToggleWatched }) {
  return (
    <article className="movie-card">
      <div>
        <h3>{title}</h3>
        <p>{genre}</p>
      </div>
      <span className={watched ? 'status watched' : 'status'}>
        {watched ? 'Переглянуто' : 'Не переглянуто'}
      </span>
      <button
        className="toggle"
        type="button"
        aria-label={`${watched ? 'Скасувати перегляд' : 'Переглянуто'}: ${title}`}
        onClick={onToggleWatched}
      >
        {watched ? 'Скасувати перегляд' : 'Переглянуто'}
      </button>
    </article>
  )
}
