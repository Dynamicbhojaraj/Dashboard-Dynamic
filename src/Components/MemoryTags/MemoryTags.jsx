// src/components/MemoryTags/MemoryTags.jsx
import React from 'react';
import './MemoryTags.css';

function MemoryTags({ tags }) {
  return (
    <div className="memory-tags">
      {tags.map((tag, index) => (
        <span key={index} className="tag">
          {tag}
        </span>
      ))}
    </div>
  );
}

export default MemoryTags;