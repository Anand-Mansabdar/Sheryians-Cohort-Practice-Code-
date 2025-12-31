import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [message, setMessage] = useState('');
  const [conversations, setConversations] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      setConversations([...conversations, { text: message, time: new Date().toLocaleTimeString() }]);
      setMessage('');
    }
  }

  return (
    <div className="app-wrapper">
      <nav className="navbar">
        <div className="nav-brand">ChatSync</div>
        <div className="nav-links">
          <a href="#" className="nav-link">Home</a>
          <a href="#" className="nav-link">Profile</a>
          <a href="#" className="nav-link">Settings</a>
        </div>
      </nav>

      <div className="chat-container">
        <div className="chat-header">
          <h2>ChatSync Messenger</h2>
        </div>
        
        <div className="messages-container">
          {conversations.map((conv, index) => (
            <div key={index} className="message">
              <p>{conv.text}</p>
              <span className="time">{conv.time}</span>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="input-form">
          <input 
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type a message..."
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  )
}

export default App