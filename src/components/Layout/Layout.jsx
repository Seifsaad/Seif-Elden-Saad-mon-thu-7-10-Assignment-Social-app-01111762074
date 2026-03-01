import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import { Offline } from 'react-detect-offline'
import { Bounce, toast } from 'react-toastify'

export default function Layout() {
  return (
    <>
        
        <Navbar/>
        <main className='min-h-screen bg-linear-to-b from-cyan-950 p-5'>
        <Outlet/>

        </main>
        <footer className='bg-black text-center text-white'>
        <h1>Footer</h1>
        <h1>Footer</h1>
        <h1>Footer</h1>
        </footer>
    </>
  )
}
