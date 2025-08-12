import { React, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'

import './App.css'

import Reason from './data-driven-section/Reason'
import Joke from './data-driven-section/Joke'
import {jokeList} from "./data-driven-section/joke"

function Header() {
  return (

      <header className='header'>
        <img className='logo react' src={reactLogo} alt="React Logo"/>

        <nav>
          <div className='nav-list' id='nav-parent'>
            <li className='child'>Pricing</li>
            <li className='child'>About</li>
            <li className='child'>Contact</li>
          </div>
        </nav>
      </header>

  )
}

console.log(Array.isArray(jokeList))
console.log(jokeList.length)

function MainContent() {

  return (

    /** Use JSON data to display all 5 jokes.
      and use mapping as well */
      
    <div>
    
      {/* <img src="react-logo.png" width="40px"/> */}

      <Reason/>
      
      {/* The Old way of using mapping method */}
      {/* {jokeList.map((item) => (

        <Joke
        key={item.id}
        heading={item.title}
        setup={item.setup} 
        punchline={item.punchline}
        />

      ))} */}

      {/* fancy way yet more clean mapping method */}
      {/* Direct parent mapping */}
      <Joke passedData={jokeList}/>
      
    </div>
    
  )
}

function Footer() {
  return (

      <footer>
        <small>
          © 2025 Mr.Panda development
        </small>
      </footer>

  )

}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <Header/>
      <MainContent />
      <Footer/>

    </>
  )
}

export default App
