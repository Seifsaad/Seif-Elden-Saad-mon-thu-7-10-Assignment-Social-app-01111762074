import React, { Children, useContext } from 'react'
import { authContext } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'


export default function ProtectedRoute({children}) {

    const {userToken}=useContext(authContext)

    if(!userToken){
        return <Navigate to="/login" />
    }


  return (
    <div>
        {children}

    </div>
  )
}
