
import { useState } from 'react'
import './Terminal.css'

export default function Terminal() {
  const [command, setCommand] = useState('')
  const [history, setHistory] = useState([
    'HSBX TERMINAL — VERSION 1.0',
    'Type "help" to see available commands.',
  ])

  function runCommand(e) {
    e.preventDefault()

    const cmd = command.trim().toLowerCase()
    if (!cmd) return

    let result = ''

    switch (cmd) {
      case 'help':
        result = 'Available: whoami, skills, projects, contact, clear'
        break
      case 'whoami':
        result = 'Computer Science Student | Cybersecurity Explorer'
        break
      case 'skills':
        result = 'Linux | Bash | Networking | Python | C | React'
        break
      case 'projects':
        result = 'Linux Administration Lab | CyberLab System Monitor'
        break
      case 'contact':
        result = 'Find me in the Contact section below.'
        break
      case 'clear':
        setHistory([])
        setCommand('')
        return
      default:
        result = `Command not found: ${cmd}. Type "help".`
    }

    setHistory(prev => [...prev, `visitor@hsbx:~$ ${cmd}`, result])
    setCommand('')
  }

  return (
    <section className="terminal-section">
      <div className="terminal-heading">
        <span>05 — INTERACTIVE TERMINAL</span>
        <span>COMMAND LINE INTERFACE</span>
      </div>

      <div className="terminal-window">
        <div className="terminal-bar">
          <span>HSBX — TERMINAL</span>
          <span>● ONLINE</span>
        </div>

        <div className="terminal-body">
          {history.map((line, index) => (
            <p key={index}>{line}</p>
          ))}

          <form onSubmit={runCommand}>
            <label>visitor@hsbx:~$ </label>
            <input
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              autoComplete="off"
              spellCheck="false"
              aria-label="Terminal command"
            />
          </form>
        </div>
      </div>

      <p className="terminal-hint">
        TYPE "HELP" TO EXPLORE ↗
      </p>
    </section>
  )
}
