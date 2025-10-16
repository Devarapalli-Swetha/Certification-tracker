import React from "react";

const Header = ({ onAdd }) => (
  <header>
    <div>
      <h1>CertTracker Pro</h1>
      <p>Professional Certification Management</p>
    </div>
    <button onClick={onAdd}>+ Add Certification</button>
  </header>
);

export default Header;
