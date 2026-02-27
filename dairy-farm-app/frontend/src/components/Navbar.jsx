import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "12px", background: "#4caf50", color: "white" }}>
      <Link to="/dashboard" style={{ marginRight: 12, color: "white" }}>Dashboard</Link>
      <Link to="/livestock" style={{ color: "white" }}>Livestock</Link>
    </nav>
  );
}
