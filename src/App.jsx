import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 const name ="anchal";
 const date=new Date();

  return (
    <>
     <p> created by {name}</p>
     <p> copyright{date.getFullYear()}</p>

    </>
  );
}

export default App
