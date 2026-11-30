import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  // Stores message from input field
  const [message, updateMessage] = useState('');

  // Default message 
  const [displayMessage, updateDisplayMessage] = useState('Hello, World!');

  // Function to update message
  function handleDisplayMessage() {
    updateDisplayMessage(message);
  }

  return (
    <div className="container">
      <h2>{displayMessage}</h2>

      <label htmlFor="message">Message to Display:</label>
      <input
        type="text"
        id="message"
        value={message}
        onChange={(e) => updateMessage(e.target.value)}
      />
      <button onClick={handleDisplayMessage}>Display Message</button>
    </div>
  );
}

export default App