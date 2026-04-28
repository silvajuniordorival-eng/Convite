import { useState } from 'react'
import './App.css'
import Convite from './Components/Convite'
import contatos from './Components/contatos'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="tela">
        <Convite />
        <contatos />



      </section>
    </>
  )
}

export default App
