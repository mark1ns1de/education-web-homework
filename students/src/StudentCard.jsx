export default function StudentCard({ name, age, course }) {
  return (
    <article className="student-card">
      <span className="course-badge">{course} курс</span>
      <h2>{name}</h2>
      <p>Вік {age}</p>
    </article>
  )
}
