import React from 'react'
import {assets} from '../assets/assets'
import { Navigate, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'

const Navbar = () => {
  //let's create navgate hook in js to navigate to login page when the button is clicked
  const navigate = useNavigate(); 
  //create an two usestate for both the loggd in and logged out account
  const[token , setToken] = useState(true);
  const[showMenu , setShowMeny] = useState(false);
  return (
    // apply css styles to this website
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400'>
      <img className='w-44 cursor-pointer ' src={assets.logo} alt="" />
      <ul className='hidden md:flex items-start gap-5 font-medium'>
        <NavLink to='/'>
          <li className='py-1'>HOME</li>
          <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden'/>
        </NavLink>
        <NavLink to='/doctors'>
          <li className='py-1'>ALL DOCTORS</li>
          <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden'/>
        </NavLink>
        <NavLink to='/about'>
          <li className='py-1'>ABOUT</li>
          <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden'/>
        </NavLink>
        <NavLink to='/contact'>
          <li className='py-1'>CONTACT</li>
          <hr className='border-none outline-none h-0.5 bg-primary w-3/5 m-auto hidden'/>
        </NavLink>
      </ul>
      <div className='flex items-center gap-4'>
          {
            token
            ? <div className='flex items-center gap-2 cursor-pointer group relative'>
              <img src={assets.profile_pic} alt="" className='w-8 rounded-full'/>
              <img src={assets.dropdown_icon} alt="" className='w-2.5' />
              <div className='absolute top-0 right-0'>
              <div>
                <p>My Profile</p>
                <p>My Appointment</p>
                <p>Logout</p>
              </div>
            </div>
            </div>
            
            :<button onClick={()=>navigate('/login')} className='bg-primary text-white py-3 px-8 rounded-full font-light hidden md:block cursor-pointer'>Create Account</button>
          }
      </div>
    </div>
  )
}

export default Navbar