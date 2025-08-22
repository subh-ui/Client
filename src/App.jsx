import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LoginPage } from './Components/LoginPage'
import { SignupPage } from './Components/SignupPage'
import { HomePage } from './Components/HomePage'
import { Navbar } from './Components/Navbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path="/login" element={<LoginPage/>}></Route>
          <Route path="/signup" element={<SignupPage/>}></Route>
          <Route path="/home" element={<HomePage/>}></Route>
          <Route path="/navbar" element={<Navbar/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
