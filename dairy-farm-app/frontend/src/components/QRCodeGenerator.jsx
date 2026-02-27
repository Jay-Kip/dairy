import React from "react";
import QRCode from "react-qr-code";

export default function QRCodeGenerator({ value }) {
  return (
    <div>
      <QRCode value={value || "No Data"} size={128} />
    </div>
  );
}
