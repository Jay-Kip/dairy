import React, { useEffect, useState } from "react";
import API from "../api";

export default function LivestockList() {
  const [cows, setCows] = useState([]);

  useEffect(() => {
    API.get("/livestock").then(res => setCows(res.data));
  }, []);

  return (
    <div>
      <h2>My Livestock</h2>
      <ul>
        {cows.map(c => (
          <li key={c.id}>{c.name} - {c.breed} - {c.lactating ? "Lactating" : "Dry"}</li>
        ))}
      </ul>
    </div>
  );
}