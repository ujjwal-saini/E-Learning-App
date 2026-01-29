import React from 'react'
import { Link } from 'react-router-dom'
function Navbar() {
  return (
   <nav className="w-full bg-white shadow-md">
        <div className="container mx-auto px-4 py-2 flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-700">
            Skill<span className="text-green-500">Learn</span>
          </div>
          <ul className="hidden md:flex space-x-8 text-gray-600 font-medium">
            <li className="hover:text-blue-600 cursor-pointer transition"> <Link to="/">Home </Link> </li>
            <li className="hover:text-blue-600 cursor-pointer transition">  <Link to="/courses">Courses</Link></li>
            <li className="hover:text-blue-600 cursor-pointer transition"> <Link to="/about">About</Link></li>
            <li className="hover:text-blue-600 cursor-pointer transition"> <Link to="/contact">Contact</Link></li>
          </ul>
          <div>
            <Link
            to="/login" className="px-5 cursor-pointer py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition font-medium">
              Login
            </Link>
          </div>
        </div>
      </nav>
  )
}

export default Navbar


