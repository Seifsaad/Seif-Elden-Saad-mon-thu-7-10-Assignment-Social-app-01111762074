import React, { createContext, useEffect, useState } from 'react'
import {jwtDecode} from 'jwt-decode'

export const authContext = createContext()

export default function AuthContextProvider({children}) {    
    
    const [userToken, setuserToken] = useState(function (){
      return localStorage.getItem('tkn')
     })

    const [userId, setuserId] = useState(null)


    // useEffect(function (){
    //     const localStorageValue=localStorage.getItem('tkn')
    //     if(localStorageValue !== null){
    //       setuserToken(localStorageValue)
    //     }
    // },[])
    
    function handleAutenticatedUserToken(tkn){
    setuserToken(tkn)
    }
    
    function clearUserToken(){
      setuserToken(null)
    } 

    function decodeUserToken(){
      const decodedToken = jwtDecode(userToken)
      
      setuserId(decodedToken.user)

    }

    useEffect(function(){
      if(userToken !== null){
        decodeUserToken()
      }
    },[userToken])

    
  return (
    <>
    
        <authContext.Provider value={{userToken , handleAutenticatedUserToken, clearUserToken, userId}}>
        {children}
        </authContext.Provider>
        
    </>
  )
}
