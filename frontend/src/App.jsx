import React from 'react'
import {Route , Routes} from 'react-router-dom'
import Home from './Pages/Home'
import Doctors from './Pages/Doctors'
import Login from './Pages/Login'
import MyAppointments from './Pages/MyAppointments'
import MyProfiles from './Pages/MyProfile'
import Contact from './Pages/Contact'
import About from './Pages/About'
import Appointment from './Pages/Appointment'
import Navbar from './Components/Navbar'

function App() {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/doctors' element = {<Doctors />} />
         <Route path='/doctors/:speciality' element = {<Doctors />} />
         <Route path='/login' element = {<Login />} />
         <Route path='/about' element={<About />}/>
         <Route path='/my-profile' element={<MyProfiles />}/>
         <Route path='/contact' element={<Contact />}/>
         <Route path='/my-appointments' element={<MyAppointments />} />
         <Route path='/my-appointments/:docId' element={<Appointment />} />
      </Routes>
    </div>
  )
}

export default App
