import { useState, Fragment } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from "./components/Header/Header";

function App() {

  return (
    <Fragment>
      <main className="tv-interface">
        <Header
          backgroundImage="/images/tv-background.jpg"
          time="12:07"
          wifiConnected={true}
        />


      </main>
    </Fragment>
  )
}

export default App
