import StudentCard from "./StudentCard"

function StudentList({ students }) {
  return (
    <>
      {students.map((student, index) => (
        <StudentCard key={index} student={student} />
      ))}
    </>
  )
}

export default StudentList
