import React from "react";
import { Link } from "react-router-dom";
import FarmLayout from "../assets/images/farm-layout.png";

export default function Dashboard() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Farm Dashboard</h1>
      <img src={FarmLayout} alt="Farm Layout" width={600} />
      <ul>
        <li><Link to="/livestock">Livestock List</Link></li>
      </ul>
    </div>
  );
}