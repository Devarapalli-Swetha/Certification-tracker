import React, { useState } from "react";

const ModalForm = ({ show, onClose, onSave }) => {
  const [form, setForm] = useState({ title: "", issuer: "", issued: "", expires: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const handleSubmit = () => {
    if (!form.title || !form.issuer || !form.issued || !form.expires) {
      alert("Please fill all fields");
      return;
    }
    if (new Date(form.expires) <= new Date(form.issued)) {
      alert("Expiry date must be after issue date");
      return;
    }
    onSave(form);
    setForm({ title: "", issuer: "", issued: "", expires: "" });
  };

  if (!show) return null;

  return (
    <div className="modal active">
      <div className="modal-content">
        <h2>Add New Certification</h2>

        <label>Certification Title</label>
        <input id="title" type="text" value={form.title} onChange={handleChange} />

        <label>Issuer</label>
        <input id="issuer" type="text" value={form.issuer} onChange={handleChange} />

        <label>Issue Date</label>
        <input id="issued" type="date" value={form.issued} onChange={handleChange} />

        <label>Expiry Date</label>
        <input id="expires" type="date" value={form.expires} onChange={handleChange} />

        <button onClick={handleSubmit}>Save Certification</button>
        <button className="cancel-btn" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default ModalForm;
