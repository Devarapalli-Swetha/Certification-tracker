import React, { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Summary from "./components/Summary";
import CertCard from "./components/CertCard";
import ModalForm from "./components/ModalForm";

function App() {
  const [certifications, setCertifications] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("certifications")) || [
      { title: "AWS Solutions Architect", issuer: "Amazon", issued: "2023-01-15", expires: "2026-01-15" },
      { title: "Google Cloud Architect", issuer: "Google", issued: "2022-06-10", expires: "2024-06-10" },
    ];
    setCertifications(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("certifications", JSON.stringify(certifications));
  }, [certifications]);

  const addCertification = (cert) => {
    setCertifications([...certifications, cert]);
    setShowModal(false);
  };

  const counts = { total: certifications.length, active: 0, expiring: 0, expired: 0 };
  certifications.forEach(cert => {
    const now = new Date();
    const exp = new Date(cert.expires);
    const diffDays = Math.ceil((exp - now) / (1000*60*60*24));
    if (diffDays < 0) counts.expired++;
    else if (diffDays <= 180) counts.expiring++;
    else counts.active++;
  });

  return (
    <div className="App">
      <Header onAdd={() => setShowModal(true)} />
      <Summary counts={counts} />
      <section>
        <h2>Your Certifications</h2>
        <div className="cert-list">
          {certifications.map((c,i) => <CertCard key={i} cert={c} />)}
        </div>
      </section>
      <ModalForm show={showModal} onClose={() => setShowModal(false)} onSave={addCertification} />
    </div>
  );
}

export default App;
