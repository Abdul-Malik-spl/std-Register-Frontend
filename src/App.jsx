import { useState } from 'react'
import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router'
import { StudentRegister } from './Component/StudentRegister'
import { AdminLogin } from './Component/AdminLogin'
import { AdminPage } from './Component/AdminPage'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<StudentRegister/>}/>
      <Route path='/adminlog' element={<AdminLogin/>}/>
      <Route path='/adminpage' element={<AdminPage/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
