import React from 'react'
import '../assets/css/form.css'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../Components/Navbar'
import Validation from '../Components/Validation'
import axios from 'axios'
import {toast} from 'react-toastify'

const Register = () => {
  const [values, setValues] = React.useState({
    name: '',
    email: '',
    password: ''
  })
  const [errors, setErrors] = React.useState({})
  const [serverErrors, setServerErrors] = React.useState([])
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = React.useState(false)
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted with values:', values)
    const errors = Validation(values)
    console.log('Validation errors:', errors)
    setErrors(errors)
    if (!errors.name && !errors.email && !errors.password) {
      console.log('Validation passed, sending to server...')
      axios.post('http://127.0.0.1:3000/register', values)
        .then(res => {
          if(res.data.success) {
            toast.success("Registration successful", {
            position: "top-right",
            autoClose: 5000
          })
            navigate('/login')
          }
        }) .catch(err => {
          if (err.response.data.errors) {
            setServerErrors(err.response.data.errors)
          } else {
            console.log(err)
          }
        })
    }
  }
  return (
    <>
      <Navbar />
      <div className='form-container'>
        <form className='form' onSubmit={handleSubmit}>
          <h1>Create Account</h1>
          <div className='form-group'>
            <label htmlFor="name" className='form-label'>Name:</label>
            <input type="text" placeholder='Full Name' className='form-control' name='name' onChange={(e) => setValues({...values, name: e.target.value})}/>
            {errors.name && <p className='error'>{errors.name}</p>}
          </div>
          <div className='form-group'>
            <label htmlFor="email" className='form-label'>Email:</label>
            <input type="email" placeholder='Email Address' className='form-control' name='email' autoComplete='off' onChange={(e) => setValues({...values, email: e.target.value})} />
            {errors.email && <p className='error'>{errors.email}</p>}
          </div>
          <div className='form-group'>
            <label htmlFor="password" className='form-label'>Password:</label>
            <div className='password-input-container'>
              <input type={showPassword ? "text" : "password"} placeholder='Password' className='form-control' name='password' onChange={(e) => setValues({...values, password: e.target.value})} />
              <button type='button' className='password-toggle' onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            {errors.password && <p className='error'>{errors.password}</p>}
          </div>
          {
            serverErrors.length > 0 && (
              serverErrors.map((error, index) => (
                <p key={index} className='error'>{error.msg}</p>
              ))
            )
          }
          <button className='form-btn'>Register</button>
          <div className='flex gap-7'>
            <p>Already have an account? </p>
            <Link to="/login" className='underline text-blue-700 hover:text-blue-900'>Login</Link>
          </div>

        </form>
      </div>
    </>
  )
}

export default Register