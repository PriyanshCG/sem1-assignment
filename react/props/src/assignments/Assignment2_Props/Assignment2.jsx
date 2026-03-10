import StudentList from "./StudentList"

function Assignment2() {
  const students = [
    {
      name: "Nobita Nobi",
      age: 20,
      course: "React",
      city: "Tokyo",
      photo: "https://i.pinimg.com/736x/e9/36/ab/e936ab240156c33be7974c2c36188bdf.jpg"
    },
    {
      name: "Doraemon",
      age: 22,
      course: "Node.js",
      city: "Future City",
      photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMAHer7Cfvy4OXdXN9FDcURBmYx6daTHjsbw&s"
    }
  ]

  return <StudentList students={students} />
}

export default Assignment2
