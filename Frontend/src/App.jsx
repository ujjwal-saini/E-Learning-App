import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landingpage from './pages/Landingpage'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import Verifyemail from './pages/Verifyemail'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="/verify-email" element={ <Verifyemail/>} />

        <Route path="/" element={<Landingpage />}>
          <Route index element={<Home />} />
          <Route path="courses" element={<Courses />} />
          <Route path="about" element={<Courses />} />
          <Route path="contact" element={<Courses />} />
          <Route path="/course/:id" element={ <CourseDetail />} />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
