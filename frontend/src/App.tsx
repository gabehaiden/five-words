import { useEffect, useState } from 'react'
import { io } from "socket.io-client"
import './App.css'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

const socket = io('http://localhost:3000', { autoConnect: false })

function App() {
  // const [count, setCount] = useState(0)
  const [, setIsConnected] = useState(socket.connected)

  useEffect(() => {
    socket.connect()

    socket.on('connection', () => {
      console.log('Connected')
      setIsConnected(true)
    })

    return () => {
      setIsConnected(false)
      socket.disconnect()

    }


  }, [])

  const joinRoom = () => {
    socket.emit('join-room', 'room1', 'user1')
  }

  const start = () => {
    socket.emit('start', 'room1')
  }

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={joinRoom}>
          Join Room
        </button>
        <button onClick={start}>
          Join Room
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
