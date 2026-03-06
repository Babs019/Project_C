import React from 'react'
import '../assets/css/form.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import {toast} from 'react-toastify'
import {FaAt, FaPhoneFlip, FaRegAddressCard, FaUserPlus} from 'react-icons/fa6'

const AddContacts = () => {
  const [values, setValues] = React.useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  })

  const navigate = useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault()
      axios.post('http://127.0.0.1:3000/add-contact', values, {
        headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
      })
        .then(res => {
          if(res.data.success) {
            toast.success("Contact added successfully", {
            position: "top-right",
            autoClose: 5000
          })
            navigate('/dashboard')
          }
        }) .catch(err => {
            console.log(err)
        });
  };
  return (
    <>
      <div className='add-form-container'>
        <form className='add-form' onSubmit={handleSubmit}>
          <h1 className='text-2xl font-bold text-center'>Add Contact</h1>
          <div className='form-group'>
            <div className='add-icon'>
              <FaUserPlus />
            </div>
            <input type="text" placeholder='Full Name' className='form-control' name='name' onChange={(e) => setValues({...values, name: e.target.value})}/>
          </div>
          <div className='form-group'>
            <div className='add-icon'>
            <FaAt />
            </div>
            <input type="email" placeholder='Email Address' className='form-control' name='email' autoComplete='off' onChange={(e) => setValues({...values, email: e.target.value})} />
          </div>
          <div className='form-group'>
            <div className='form-group'>
              <div className='add-icon'>
                <FaPhoneFlip />
              </div>
              <input type="text" placeholder='Phone Number' className='form-control' name='phone' onChange={(e) => setValues({...values, phone: e.target.value})} />
            </div>
          </div>
          <div className='form-group'>
            <div className='add-icon'>
            <FaRegAddressCard />
            </div>
              <input type="text" placeholder='Enter Address' className='form-control' name='address' onChange={(e) => setValues({...values, address: e.target.value})} />
            </div>
          <button className='form-btn'>Add Contact</button>
        </form>
      </div>
    </>
  )
}

export default AddContacts;