import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [serverStatus, setServerStatus] = useState<string>('Checking...');

  useEffect(() => {
    // Test connection to backend
    fetch('/api/health')
      .then(res => res.json())
      .then(data => setServerStatus(data.message))
      .catch(_ => setServerStatus('Server not connected'));
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>♟️ Online Chess Game</h1>
        <p>Server Status: {serverStatus}</p>
        <div style={{ marginTop: '2rem' }}>
          <button style={{ margin: '0.5rem', padding: '1rem 2rem' }}>
            Play vs Player
          </button>
          <button style={{ margin: '0.5rem', padding: '1rem 2rem' }}>
            Play vs Bot
          </button>
        </div>
      </header>
    </div>
  )
}

export default App