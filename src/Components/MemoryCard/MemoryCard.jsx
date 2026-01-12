// src/components/MemoryCard/MemoryCard.jsx
import React from 'react';
import MemoryTags from '../MemoryTags/MemoryTags';
import './MemoryCard.css';

function MemoryCard({ time, content, tags = [], dateLabel, minimal = false }) {
  return (
    <div className={`memory-card ${minimal ? 'minimal' : ''}`}>
      <div className="memory-header">
        <span className="time">{time}</span>
        {dateLabel && <span className="date-label">{dateLabel}</span>}
      </div>
      {content && <div className="memory-content">{content}</div>}
      {tags.length > 0 && <MemoryTags tags={tags} />}
    </div>
  );
}

export default MemoryCard;