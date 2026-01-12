// src/components/ChatBubble/ChatBubble.jsx
import React from 'react';
import './ChatBubble.css';

function ChatBubble({ type = 'question', children }) {
  return (
    <div className={`chat-bubble ${type}`}>
      {children}
    </div>
  );
}

export default ChatBubble;