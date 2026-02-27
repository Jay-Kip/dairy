import React, { useState } from "react";
import QrScanner from "react-qr-scanner";

export default function QRCodeScanner({ onScan }) {
  const [data, setData] = useState("");

  const handleScan = (result) => {
    if (result) {
      setData(result.text);
      if (onScan) onScan(result.text);
    }
  };

  return (
    <div>
      <QrScanner delay={300} onScan={handleScan} onError={(err) => console.error(err)} />
      <p>Scanned QR: {data}</p>
    </div>
  );
}
