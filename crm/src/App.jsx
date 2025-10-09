import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Login } from './components/login'
import { Register } from './components/register'
import { BrowserRouter, Route, Routes } from 'react-router'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <div className='@container/main mx-0 my-0 px-0 py-0 !h-[100vh]'>
          <Routes>
            <Route path='/' element={<Login />} />
            <Route path='/register' element={<Register />} />

          </Routes>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
