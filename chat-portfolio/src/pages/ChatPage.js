import React, { useState } from 'react';

const ChatPage = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hello! This is a test message.', sender: 'other' },
    { id: 2, text: 'Hi there! This is a response.', sender: 'me' },
    { id: 3, text: 'How are you today?', sender: 'other' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, { id: Date.now(), text: newMessage, sender: 'me' }]);
      setNewMessage('');
    }
  };

  const chatContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    height: 'calc(100vh - 60px)', // Adjust for navbar height
    maxWidth: '800px',
    margin: '0 auto',
    border: '1px solid #ddd',
    borderRadius: '8px',
    overflow: 'hidden',
    fontFamily: 'Arial, sans-serif',
  };

  const messageListStyle = {
    flex: 1,
    overflowY: 'auto',
    padding: '20px',
    backgroundColor: '#f9f9f9',
  };

  const messageStyle = (sender) => ({
    display: 'flex',
    justifyContent: sender === 'me' ? 'flex-end' : 'flex-start',
    marginBottom: '15px',
  });

  const messageBubbleStyle = (sender) => ({
    backgroundColor: sender === 'me' ? '#007bff' : '#e9e9eb',
    color: sender === 'me' ? 'white' : 'black',
    padding: '10px 15px',
    borderRadius: '20px',
    maxWidth: '70%',
  });

  const inputContainerStyle = {
    display: 'flex',
    padding: '10px',
    borderTop: '1px solid #ddd',
    backgroundColor: 'white',
  };

  const inputStyle = {
    flex: 1,
    padding: '10px 15px',
    borderRadius: '20px',
    border: '1px solid #ccc',
    marginRight: '10px',
    fontSize: '16px',
  };

  const sendButtonStyle = {
    padding: '10px 20px',
    borderRadius: '20px',
    border: 'none',
    backgroundColor: '#007bff',
    color: 'white',
    cursor: 'pointer',
    fontSize: '16px',
  };

  return (
    <div style={chatContainerStyle}>
      <div style={messageListStyle}>
        {messages.map(message => (
          <div key={message.id} style={messageStyle(message.sender)}>
            <div style={messageBubbleStyle(message.sender)}>
              {message.text}
            </div>
          </div>
        ))}
      </div>
      <div style={inputContainerStyle}>
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          style={inputStyle}
          placeholder="Type a message..."
        />
        <button onClick={handleSendMessage} style={sendButtonStyle}>
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatPage;
