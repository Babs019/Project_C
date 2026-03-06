import React, { useContext, useEffect } from 'react'
import { userContext } from '../App'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { useNavigate } from 'react-router-dom'

const Logout = () => {
  const { setUser } = useContext(userContext)
  const MySwal = withReactContent(Swal)
  const navigate = useNavigate()

  useEffect(() => {
    MySwal.fire({
      title: 'Are you sure?',
      text: "You will be logged out of your account!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, log me out!'
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.clear()
        setUser(null)
        navigate("/")
      } else {
        navigate(-1)
      }
    })
  }, [])

  return null
}

export default Logout