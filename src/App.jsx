import {BrowserRouter, Routes, Route } from 'react-router'
import './App.css'
import { LoginComponent } from './view/session/LoginComponent'
import { CitaForm } from './component/CitaForm'
import { CitaList } from './component/CitaList'
import { RegisterComponent } from './view/session/RegisterComponent'

function App() {
  
  return (
    <>
      <BrowserRouter>
      <Routes>
      <Route path = "/" element = {<LoginComponent/>} />
      <Route path = "/register" element = {<RegisterComponent/>} />
      <Route path = "/citaform" element = {<CitaForm/>} />
      <Route path = "/citalist" element = {<CitaList/>} />
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
