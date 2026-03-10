function StudentCard({ student }) {
  return (
    <div className="card student-card">
      <img src={student.photo} alt={student.name} />

      <h3>{student.name}</h3>
      <p><strong>Age:</strong> {student.age}</p>
      <p><strong>Course:</strong> {student.course}</p>
      <p><strong>City:</strong> {student.city}</p>
    </div>
  )
}

export default StudentCard
