import { useState } from "react"

function Counter({ initialValue }) {
  const [count, setCount] = useState(initialValue)

  return (
    <div className="card counter-card">
      <h3>Counter</h3>

      <div className="counter-value">{count}</div>

      <div className="counter-buttons">
        <button onClick={() => setCount(count + 1)}>Increase</button>

        <button
          onClick={() => {
            if (count > 0) setCount(count - 1)
          }}
        >
          Decrease
        </button>

        <button className="reset-btn" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  )
}

export default Counter
