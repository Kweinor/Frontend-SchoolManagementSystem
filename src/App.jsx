//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from "./pages/Dashboard"
import Settings from "./pages/Settings"
import Billing from "./pages/Billing"
import Teachers from "./pages/Teachers"
import Student from "./pages/Student"
import AppLayout from './AppLayout'
import AddTeacherForm from './AddTeacherForm'
import LogOut from './LogOut'
import Login from './Login'
import Teacherlist from './pages/Teacherlist'
import TeacherDetails from './pages/TeacherDetails'

function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
     <Routes>
      <Route element={<AppLayout/>}>
      <Route index element={<Navigate replace to="login"/>}/>
      <Route path="dashboard" element={<Dashboard/>}/>
      <Route path="student" element={<Student/>}/>
      <Route path="teachers" element={<Teachers/>}/>
      <Route path="billing" element={<LogOut/>}/>
      <Route path="settingsandprofile" element={<Settings/>}/>
      <Route path="exams" element={<AddTeacherForm/>}/>
      <Route path="features" element={<LogOut/>}/>
      <Route path="teacherlist" element={<Teacherlist/>}/>
      <Route path="teacherdetails" element={<TeacherDetails/>}/>
      </Route>
      <Route path="login" element={<Login/>}/>

     
     </Routes>
     </BrowserRouter>
   { /*  <StyledHeader>
        Click on the Vite and React logos to learn more
      </StyledHeader>*/}
    </>
  )
}

export default App
