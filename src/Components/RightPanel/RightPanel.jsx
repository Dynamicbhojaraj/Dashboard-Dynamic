// src/components/RightPanel/RightPanel.jsx
import React from 'react';
import MemoryControl from '../MemoryControl/MemoryControl';
import ChatBubble from '../ChatBubble/ChatBubble';
import Recommendations from '../Recommendations/Recommendations';
import QuestionInput from '../QuestionInput/QuestionInput';
import './RightPanel.css';

function RightPanel() {
  return (
    <div className="right-panel">
      <div className="ai-chat-section">
        <h2 className="chat-title">AI Chat</h2>
        
        <MemoryControl />
        
        <ChatBubble type="question">
          Remind me who I spoke to about internships.
        </ChatBubble>
        
        <ChatBubble type="ai-response">
          You spoke with Prof. Smith today at 3 PM about a summer internship. <span className="memory-ref">[mem: b340]</span>
        </ChatBubble>
        
        <div className="memory-used">
          I used memory <span className="memory-ref">[b340]</span>.
        </div>
        
        <Recommendations />
        
        <QuestionInput />
      </div>
    </div>
  );
}

export default RightPanel;