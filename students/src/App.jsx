import { useState } from 'react'
import Counter from './Counter.jsx'
import StudentCard from './StudentCard.jsx'
import './App.css'

const students = [
  { id: 1, name: 'Олена Коваль', age: 18, course: 1 },
  { id: 2, name: 'Максим Шевченко', age: 19, course: 2 },
  { id: 3, name: 'Ірина Мельник', age: 20, course: 2 },
  { id: 4, name: 'Андрій Бондар', age: 21, course: 3 },
]

const courses = [...new Set(students.map((student) => student.course))]

export default function App() {
  const [showStudents, setShowStudents] = useState(true)
  const [course, setCourse] = useState('all')

  const filteredStudents = students.filter(
    (student) => course === 'all' || student.course === Number(course),
  )
  const visibleStudents = showStudents ? filteredStudents : []

  return (
    <main className="layout">
      <h1>Каталог студентів</h1>
      <div className="catalog-controls">
        <label>
          Курс навчання
          <select value={course} onChange={(event) => setCourse(event.target.value)}>
            <option value="all">Усі курси</option>
            {courses.map((item) => (
              <option key={item} value={item}>{item} курс</option>
            ))}
          </select>
        </label>
        <button
          className="secondary"
          type="button"
          aria-expanded={showStudents}
          aria-controls="student-list"
          onClick={() => setShowStudents((visible) => !visible)}
        >
          {showStudents ? 'Приховати студентів' : 'Показати студентів'}
        </button>
      </div>
      <p className="result-count" role="status">
        Показано студентів <strong>{visibleStudents.length}</strong>
      </p>
      <ul className="student-grid" id="student-list" hidden={!showStudents}>
        {visibleStudents.map(({ id, name, age, course: studentCourse }) => (
          <li key={id}>
            <StudentCard name={name} age={age} course={studentCourse} />
          </li>
        ))}
      </ul>
      <Counter />
    </main>
  )
}
