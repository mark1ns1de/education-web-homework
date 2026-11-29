import { useState } from 'react'

export default function Counter() {
  const [visits, setVisits] = useState(0)

  return (
    <section className="counter" aria-labelledby="attendance-heading">
      <div>
        <h2 id="attendance-heading">Відвідування заняття</h2>
        <p role="status">Кількість відвідувань <strong>{visits}</strong></p>
      </div>
      <div className="actions">
        <button type="button" onClick={() => setVisits((count) => count + 1)}>
          Додати відвідування
        </button>
        <button className="secondary" type="button" onClick={() => setVisits(0)}>
          Скинути
        </button>
      </div>
    </section>
  )
}
