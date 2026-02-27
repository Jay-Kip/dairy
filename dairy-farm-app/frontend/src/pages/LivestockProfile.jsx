import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";
import QRCodeGenerator from "../components/QRCodeGenerator";

export default function LivestockProfile() {
  const { id } = useParams();
  const [cow, setCow] = useState(null);

  useEffect(() => {
    API.get(`/livestock/${id}`)
      .then(res => setCow(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!cow) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{cow.name}</h1>
      <QRCodeGenerator value={cow.qr_code} />
      <p>Breed: {cow.breed}</p>
      <p>Date of Birth: {cow.dob}</p>
      <p>Lactating: {cow.lactating ? "Yes" : "No"}</p>
      <p>Incalf: {cow.incalf ? "Yes" : "No"}</p>
    </div>
  );
}
