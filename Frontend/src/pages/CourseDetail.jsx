import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import Loader from '../components/Loader'

function CourseDetail() {
 const { id } = useParams()
  const [course, setCourse] = useState(null)


  useEffect(() => {
    axios.get(`https://e-learning-backend-tan.vercel.app/api/courses/${id}`)
      .then(res => setCourse(res.data))
      .catch(err => console.log(err))
  }, [id])

  if (!course) {
    return <Loader/>
  }
  

  return (
    <div className="container mx-auto px-6 my-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
      
  
      <div className="lg:col-span-2 space-y-6">
        
        <div className="relative rounded-xl overflow-hidden shadow">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-72 object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/80 rounded-full p-4 cursor-pointer">
              ▶
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Course Content</h2>

          <ul className="space-y-3">
            {course.modules?.map((mod, index) => (
              <li
                key={index}
                className="flex justify-between items-center border p-3 rounded-lg hover:bg-gray-50"
              >
                <span>📘 {mod.title}</span>
                <span>▶</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="space-y-6">
        
        <div className="bg-white rounded-xl shadow p-6">
          <h1 className="text-2xl font-bold">{course.title}</h1>
          <p className="text-gray-500 mt-2">{course.description}</p>

          <h2 className="text-2xl font-bold mt-4">₹{course.price}</h2>

          <button className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition">
            Enroll Now →
          </button>
        </div>

      
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">What you'll learn</h2>
          <ul className="space-y-2 text-sm text-gray-600">
            {course.learningPoints?.map((point, index) => (
              <li key={index}>✅ {point}</li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  )
}

export default CourseDetail
