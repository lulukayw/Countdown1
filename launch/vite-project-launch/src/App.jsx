import { useState } from 'react'
import './App.css'
import jakeTheDog from './assets/jake.png'

function App() {
  const [count, setCount] = useState(0)

  return (
     <>
      <h1>About Me</h1>

      <p className="highlight">My name is Lulu Wilson!</p> 

      <p>I am a third year at UVA double majoring in Computer Science and Math.</p>

      <p>Some of my hobbies are:</p>
      <ul>
        <li>Crochet</li>
        <li>Singing</li>
        <li>Dance</li>
        <li>Reading</li>
      </ul>

      <p>I also have a dog named Jake. There is a picture of him below!</p>

      <img src={jakeTheDog} alt="Jake the dog" />

      <p>
        If you want to learn more about me, go to{" "}
        <a
          href="https://luluwilson.xyz/"
          target="_blank"
        >
          my webpage.
        </a>
      </p>
    </>
  )
}

export default App
