// src/components/Recommendations/Recommendations.jsx
import React from 'react';
import './Recommendations.css';

function Recommendations() {
  const recommendations = [
    "• Meet with Prof. Smith at 3 PM discuss a summer internship.",
    "• Daily Stitched Summary: Discussed research assistant tasks with Dr. Chen, completed AI ethics assignment and planned code re...",
    "• Completed AI ethics assignment focused on bias and safety."
  ];

  const highlightText = (text) => {
    const highlights = [
      "Meet with Prof. Smith at 3 PM",
      "Daily Stitched Summary",
      "Completed AI ethics assignment"
    ];
    
    let highlightedText = text;
    highlights.forEach(highlight => {
      if (text.includes(highlight)) {
        highlightedText = highlightedText.replace(
          highlight, 
          `<span class="highlight">${highlight}</span>`
        );
      }
    });
    
    return { __html: highlightedText };
  };

  return (
    <div className="recommendations">
      <div className="recommendations-header">
        <div className="blue-circle"></div>
        <span>Recommended for: suggestions</span>
      </div>
      
      {recommendations.map((rec, index) => (
        <div 
          key={index} 
          className="recommendation-item"
          dangerouslySetInnerHTML={highlightText(rec)}
        />
      ))}
    </div>
  );
}

export default Recommendations;