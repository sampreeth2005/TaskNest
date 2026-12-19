import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import './App.css'

function App() {
  const [name, setName] = useState('')
  return (
    <div className="app">
      <header className="navbar">
        <h2>TaskNest</h2>
        <span>Student Workspace</span>
      </header>

      <main className="main-content">
        <p className="eyebrow">YOUR PRODUCTIVITY SPACE</p>

        <h1>Stay on top of every task.</h1>

        <p className="description">
          Organize your assignments, manage deadlines
          and track your progress in one place.
        </p>

        <div>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />

          <p>Hello, {name}</p>
        </div>

        <section className="features">
          <div className="feature-card">
            <span>01</span>
            <h3>Organize Tasks</h3>
            <p>Keep your academic and personal work organized.</p>
          </div>

          <div className="feature-card">
            <span>02</span>
            <h3>Manage Deadlines</h3>
            <p>Know what needs your attention and when.</p>
          </div>

          <div className="feature-card">
            <span>03</span>
            <h3>Track Progress</h3>
            <p>See how much work you have completed.</p>
          </div>
        </section>
        <Dashboard />
      </main>
    </div>
  )
}

export default App
