import React, { useEffect, useState } from "react";
import API from "../api/api";
import { Link } from "react-router-dom";

export default function LivestockList() {
  const [livestock, setLivestock] = useState([]);

  useEffect(() => {
    API.get("/livestock")
      .then(res => setLivestock(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Livestock List</h1>
      {livestock.map(cow => (
        <div key={cow.qr_code} style={{ marginBottom: 12 }}>
          <Link to={`/livestock/${cow.qr_code}`}>{cow.name} ({cow.breed})</Link>
        </div>
      ))}
    </div>
  );
}
