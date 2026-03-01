import React, { Children, useContext } from 'react'
import { authContext } from '../context/AuthContext'
import { Navigate } from 'react-router-dom'


export default function AuthProtectedRoute({children}) {

    const {userToken}=useContext(authContext)

    if(userToken){
        return <Navigate to="/home" />
    }


  return (
    <div>
        {children}

    </div>
  )
}
