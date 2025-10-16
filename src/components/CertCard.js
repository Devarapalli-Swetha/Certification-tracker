import React from "react";

const CertCard = ({ cert }) => {
  const now = new Date();
  const expires = new Date(cert.expires);
  const diffDays = Math.ceil((expires - now) / (1000 * 60 * 60 * 24));

  let status = "active";
  if (diffDays < 0) status = "expired";
  else if (diffDays <= 180) status = "expiring";

  return (
    <div className="cert-card">
      <span className={`status ${status}`}>
        {status === "active"
          ? "Active"
          : status === "expiring"
          ? "Expiring Soon"
          : "Expired"}
      </span>
      <h3>{cert.title}</h3>
      <div className="issuer">{cert.issuer}</div>
      <div className="dates">
        <strong>Issued:</strong> {cert.issued} <br />
        <strong>Expires:</strong> {cert.expires}
      </div>
    </div>
  );
};

export default CertCard;
