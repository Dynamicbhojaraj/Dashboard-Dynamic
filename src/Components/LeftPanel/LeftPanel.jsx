// src/components/LeftPanel/LeftPanel.jsx
import React from 'react';
import Section from '../Section/Section';
import MemoryCard from '../MemoryCard/MemoryCard';
import './LeftPanel.css';

function LeftPanel() {
  const todayMemories = [
    {
      time: "2.30 PM",
      content: "Meet with Prof. Smith at 3 PM to discuss a summer internship opportunity.",
      tags: ["Internship", "professor"]
    },
    {
      time: "2.30 PM",
      content: "Daily Stitched Summary: Discussed research assistant tasks with Dr. Chen, completed AI ethics assignment, and planned code review for hackathon.",
      tags: ["assignment", "ethics"]
    }
  ];

  const yesterdayMemories = [
    {
      time: "2.12 AM",
      content: "Completed AI ethics assignment focused on bias and safety.",
      tags: ["assignment", "ethics"]
    }
  ];

  const tuesdayMemories = [
    {
      time: "1.15 AM",
      dateLabel: "April 23",
      minimal: true
    }
  ];

  return (
    <div className="left-panel">
      <Section title="Today">
        {todayMemories.map((memory, index) => (
          <MemoryCard key={index} {...memory} />
        ))}
      </Section>

      <Section title="Yesterday">
        {yesterdayMemories.map((memory, index) => (
          <MemoryCard key={index} {...memory} />
        ))}
      </Section>

      <Section title="Tuesday, April 23">
        {tuesdayMemories.map((memory, index) => (
          <MemoryCard key={index} {...memory} />
        ))}
      </Section>
    </div>
  );
}

export default LeftPanel;