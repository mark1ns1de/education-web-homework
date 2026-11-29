import Counter from './Counter.jsx'
import StudentCard from './StudentCard.jsx'
import './App.css'

const students = [
  { id: 1, name: 'Олена Коваль', age: 18, course: 1 },
  { id: 2, name: 'Максим Шевченко', age: 19, course: 2 },
  { id: 3, name: 'Ірина Мельник', age: 20, course: 2 },
  { id: 4, name: 'Андрій Бондар', age: 21, course: 3 },
]

export default function App() {
  return (
    <main className="layout">
      <h1>Каталог студентів</h1>
      <ul className="student-grid">
        {students.map(({ id, name, age, course }) => (
          <li key={id}>
            <StudentCard name={name} age={age} course={course} />
          </li>
        ))}
      </ul>
      <Counter />
    </main>
  )
}
