import React from 'react'
import Navbar from '../components/navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './../components/Footer/Footer';

export default function Layout() {
  return (
    <div>
      <Navbar />
      <main className='pt-28 sm:pt-20 md:pt-20'>
        <Outlet />
      </main>
      <a
        href="https://wa.me/201212694594"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 bg-green-600 p-4 rounded-full shadow-lg hover:bg-green-700 transition"
      >
        💬
      </a>

      <Footer />
    </div>
  )
}
