import React from 'react'
import '../assets/css/navbar.css'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { userContext } from '../App'

const Navbar = () => {
  const {user} = useContext(userContext)
  return (
    <div className="navbar bg-blue-950 text-white">
        <div className="navbar-left">
            <Link to="/" className='navbar-brand text-blue-400 font-bold text-2xl'>
                CONTACT MS
            </Link>
        </div>
        <div className="navbar-right">
            <Link to="/about" className='navbar-link'>About</Link>
            {
                user ? <>
                    <Link to="/dashboard" className='navbar-link'>Contact</Link>
                    <Link to="/register" className='navbar-link'>{user.name}</Link>
                    <Link to="/logout" className='navbar-link'>Logout</Link>
                </>
                : <>
                    <Link to="/login" className='navbar-link'>Login</Link>
                    <Link to="/register" className='navbar-link'>Register</Link>
                </>
            }
            
        </div>
    </div>
  )
}

export default Navbar