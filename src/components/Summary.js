import React from "react";

const Summary = ({ counts }) => (
  <div className="summary">
    <div>
      <h2>Total Certifications</h2>
      <p>{counts.total}</p>
    </div>
    <div>
      <h2>Active</h2>
      <p>{counts.active}</p>
    </div>
    <div>
      <h2>Expiring Soon</h2>
      <p>{counts.expiring}</p>
    </div>
    <div>
      <h2>Expired</h2>
      <p>{counts.expired}</p>
    </div>
  </div>
);

export default Summary;
