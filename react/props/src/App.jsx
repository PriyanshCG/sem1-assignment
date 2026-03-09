import Assignment2 from "./assignments/Assignment2_Props/Assignment2"
import Assignment3 from "./assignments/Assignment3_useState/Assignment3"
import Assignment4 from "./assignments/Assignment4_useEffect/Assignment4"
import Assignment5 from "./assignments/Assignment5_LikeButton/Assignment5"
import Assignment6 from "./assignments/Assignment6_Search/Assignment6"

function App() {
  return (
    <>
      <section className="section">
        <h1>Assignment 2 – Props & Component Communication</h1>
        <Assignment2 />
      </section>

      <section className="section">
        <h1>Assignment 3 – useState (Counter Dashboard)</h1>
        <Assignment3 />
      </section>

      <section className="section">
        <h1>Assignment 4 – useEffect (User API)</h1>
        <Assignment4 />
      </section>

      <section className="section">
        <h1>Assignment 5 – Like Button System</h1>
        <Assignment5 />
      </section>

      <section className="section">
        <h1>Assignment 6 – Product Search</h1>
        <Assignment6 />
      </section>
    </>
  )
}

export default App
