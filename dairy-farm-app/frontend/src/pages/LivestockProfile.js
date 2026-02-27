import React from "react";
import QRCode from "qrcode.react";

export default function LivestockProfile({ cow }) {
  return (
    <div>
      <h2>{cow.name}</h2>
      <p>Breed: {cow.breed}</p>
      <p>Lactating: {cow.lactating ? "Yes" : "No"}</p>
      <QRCode value={cow.qr_code} />
    </div>
  );
}