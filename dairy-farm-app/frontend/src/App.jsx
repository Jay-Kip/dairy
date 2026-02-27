import React, { useEffect, useState } from "react";

function App() {
  const [livestock, setLivestock] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/livestock", {
      headers: {
        Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmcmVzaCI6ZmFsc2UsImlhdCI6MTc3MjE3Mzg1NiwianRpIjoiNGQzYjljMGEtYmQyYi00NGRjLTg4MGMtYzViNzliZWUzMDg5IiwidHlwZSI6ImFjY2VzcyIsInN1YiI6MiwibmJmIjoxNzcyMTczODU2LCJjc3JmIjoiMmYzYjRmYWMtNTg4Yi00MmZhLTg0MTctMWNjNWE5YmMwZTRkIiwiZXhwIjoxNzcyMjYwMjU2fQ.ghKXz44ZT6t8pPiYeUGUZk1TUh37f1-3ycR1R0Qc6qQ"
      }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setLivestock(data);
        } else {
          setError(data.msg || "Unauthorized access");
        }
      })
      .catch(err => setError("Server connection failed"));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dairy Farm App</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <h2>Your Livestock</h2>

      {livestock.length === 0 ? (
        <p>No animals found</p>
      ) : (
        livestock.map(cow => (
          <div key={cow.id}>
            <h3>{cow.name}</h3>
            <p>Breed: {cow.breed}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
