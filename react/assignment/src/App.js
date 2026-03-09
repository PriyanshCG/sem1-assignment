import StudentList from "./StudentList";

function App() {
  const students = [
    { name: "Rahul", age: 20, course: "BCA", city: "Delhi" },
    { name: "Priya", age: 21, course: "BSc", city: "Mumbai" },
    { name: "Aman", age: 22, course: "BTech", city: "Pune" }
  ];

  return (
    <div>
      <h1>Student List</h1>
      <StudentList students={students} />
    </div>
  );
}

export default App;
