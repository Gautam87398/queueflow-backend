import React, { useEffect, useState } from "react";

function App() {
  const [queue, setQueue] = useState([]);
  const [token, setToken] = useState("");

  // Fetch Queue
  const getQueue = async () => {
    const res = await fetch("http://127.0.0.1:8000/queue");
    const data = await res.json();
    setQueue(data);
  };

  // Add Token
  const addToken = async () => {
    if (!token) return;
    await fetch(`http://127.0.0.1:8000/queue/${token}`, {
      method: "POST",
    });
    setToken("");
    getQueue();
  };

  // Remove Token (FIFO)
  const removeToken = async () => {
    await fetch("http://127.0.0.1:8000/queue", {
      method: "DELETE",
    });
    getQueue();
  };

  useEffect(() => {
    getQueue();

    const interval = setInterval(() => {
      getQueue();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      fontFamily: "Arial",
      marginTop: "40px"
    }}>
      <h1 style={{ color: "#2c3e50" }}>QFlow Queue System 🚀</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter Token (A4)"
          value={token}
          onChange={(e) => setToken(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            marginRight: "10px"
          }}
        />
        <button
          onClick={addToken}
          style={{
            padding: "10px 20px",
            backgroundColor: "#3498db",
            color: "white",
            border: "none",
            borderRadius: "5px",
            marginRight: "10px",
            cursor: "pointer"
          }}
        >
          Add
        </button>

        <button
          onClick={removeToken}
          style={{
            padding: "10px 20px",
            backgroundColor: "#e74c3c",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Serve (Remove)
        </button>
      </div>

      <h2>Queue</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 80px)",
        gap: "15px"
      }}>
        {queue.map((q, index) => (
          <div key={index} style={{
            padding: "15px",
            backgroundColor: "#ecf0f1",
            borderRadius: "10px",
            fontWeight: "bold",
            textAlign: "center"
          }}>
            {q}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;