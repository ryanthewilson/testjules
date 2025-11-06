import React from 'react';
import './ChatPlayback.css';

const ChatPlayback = ({ chat }) => {
  return (
    <div className="chat-playback">
      <h3>Bot Chat Session</h3>
      <div className="messages">
        {chat.messages.map((message, index) => (
          <div key={index} className="message">
            <strong>{message.author}:</strong> {message.content}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatPlayback;
