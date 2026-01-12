// src/components/QuestionInput/QuestionInput.jsx
import React from 'react';
import './QuestionInput.css';

function QuestionInput() {
  return (
    <div className="input-container">
      <input 
        type="text" 
        placeholder="Ask a question..." 
        className="question-input"
      />
    </div>
  );
}

export default QuestionInput;