import { useState } from 'react'
import Counter from './components/counter'
import Debug from './components/Debug'
import ThemeTouggle from './components/ThemeTouggle'
import Timer from './components/Timer'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Counter />
      <Debug />
      <ThemeTouggle/>
      <Timer />
    </div>
  )
}

export default App