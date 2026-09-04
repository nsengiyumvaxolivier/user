import { useState } from 'react'
import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './Home'
import Add from './Add'


function App() {
  const [count, setCount] = useState(0)

  return (
   
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<Add />}></Route>
  </Routes>
  </BrowserRouter>
  
  )
}

export default App
