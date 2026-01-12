// src/components/Section/Section.jsx
import React from 'react';
import './Section.css';

function Section({ title, children }) {
  return (
    <div className="section">
      <h2 className="section-title">{title}</h2>
      {children}
    </div>
  );
}

export default Section;