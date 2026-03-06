import React, { useEffect } from 'react'
import Home from './Pages/Home'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Register from './Pages/Register'
import Login from './Pages/Login'
import { ToastContainer } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css";
import { createContext } from 'react'
import axios from 'axios'
import Dashboard from './Pages/Dashboard'
import Contacts from './Components/Contacts'
import AddContacts from './Components/AddContact'
import EditContact from './Components/EditContact'
import Logout from './Components/Logout'
import ProtectedRoutes from './Components/ProtectedRoutes'
import NotFound from './Pages/NotFound'


export const userContext = createContext(null)

export const BackendUrl = 'http://localhost:3000'


const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path:  '/register',
    element: <Register />
  },
    {
    path:  '/login',
    element: <Login />
  },
  {
    path: '/dashboard',
    element: <ProtectedRoutes><Dashboard/></ProtectedRoutes>,
    children: [
      {
        index: true,
        element: <Contacts />
      },
      {
        path: "/dashboard/add-contact",
        element: <AddContacts />
      },
      {
        path: "/dashboard/edit-contact/:id",
        element: <EditContact />
      }
    ]
  },
  {
    path:  '/logout',
    element: <Logout />
  },
  {
    path: '*',
    element: <NotFound />
  }
])

const App = () => {
  const [user, setUser] = React.useState()
  useEffect(() =>{
    axios.get('http://127.0.0.1:3000/verify', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    })
    .then(res => {
      if(res.data.success) {
        setUser(res.data.user)
      }
    }) .catch(err => {
      console.log(err)
    })
  }, [])
  return (
    <>
    <ToastContainer />
    <userContext.Provider value={{user, setUser}}>
      <RouterProvider router={router} />
    </userContext.Provider>
    </>
  )
}

export default App