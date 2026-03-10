import { useEffect, useState } from "react"

function Assignment4() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])

  return (
    <div className="grid">
      {users.map(user => (
        <div key={user.id} className="card user-card">
          <h3>{user.name}</h3>
          <p>Email: {user.email}</p>
          <p>City: {user.address.city}</p>
          <p>Company: {user.company.name}</p>
        </div>
      ))}
    </div>
  )
}

export default Assignment4
