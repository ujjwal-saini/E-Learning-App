import React from 'react'
import CourseCard from '../components/CourseCard'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'

function Home() {
  return (
    <div>
      <div className="  h-96 bg-blue-700 rounded-b-2xl flex flex-col justify-center items-center text-center text-white ">
        <h1 className="text-4xl font-bold">
          Learn New Skills Online
        </h1>
        <h2 className="text-lg text-blue-100">
          Upgrade Your Career Today
        </h2>
        <div className="flex gap-4 mt-4">
          <Link to="/courses" className="px-6 py-2 bg-white text-blue-700 rounded-md font-medium hover:bg-gray-200 transition cursor-pointer">
            Explore Courses
          </Link>
          <button className="px-6 py-2 bg-green-500 text-white rounded-md font-medium hover:bg-green-600 transition cursor-pointer">
            Join for Free
          </button>
        </div>
      </div>
      <h2 className="text-2xl font-bold text-center mb-8 mt-4">
        Popular Courses
      </h2>
      <CourseCard limit={3} />
      <div className="flex justify-end mb-10 px-6">
        <Link to="/courses"
          className="flex items-center gap-2 text-blue-600 font-medium hover:text-blue-800 transition">
          View All Courses
          <span className="text-xl">→</span>
        </Link>
      </div>

      <Footer/>
    </div>
  )
}

export default Home
