import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div>
        <h1>404 - Page Not Found</h1>
        <h2>Go back to the <Link to="/" className='text-blue-900 hover:underline'>Home</Link></h2>
    </div>
  )
}

export default NotFound