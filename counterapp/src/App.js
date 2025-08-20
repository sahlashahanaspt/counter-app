import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter App</h1>
      <h2>{count}</h2>

      <button
        onClick={() => setCount(count + 1)}
        style={{
          backgroundColor: "green",
          color: "white",
          padding: "10px 20px",
          marginRight: "10px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Increment
      </button>

      <button
        onClick={() => count > 0 && setCount(count - 1)}
        style={{
          backgroundColor: "red",
          color: "white",
          padding: "10px 20px",
          marginRight: "10px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Decrement
      </button>

      <button
        onClick={() => setCount(0)}
        style={{
          backgroundColor: "blue",
          color: "white",
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Reset
      </button>
    </div>
  );
}

export default App;