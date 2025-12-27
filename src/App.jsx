import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './component/Header'
import AddPost from './pages/AddPost'
import DisplayPost from './pages/DisplayPost'
import Error from './component/Error'
import EditPost from './pages/EditPost'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
      <Header/>

      <Routes>

        {/* Default request url */}
      <Route path='/' element={<DisplayPost/>}/>

      <Route path='/add' element={<AddPost/>}/>
      <Route path ='/display' element={<DisplayPost/>}/>

      {/* Fallback */}
      <Route path='*' element={<Error/>}/>

      <Route path='edit/:id' element={<EditPost/>}/>
      <Route/>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
