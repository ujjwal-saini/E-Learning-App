import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import Loader from './Loader'

function CourseCard({ limit }) {
  const [coursesData, setCoursesData] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    axios
      .get('https://e-learning-backend-tan.vercel.app/api/courses')
      .then(response => {
        setCoursesData(response.data)
      })
      .catch(error => {
        console.error('Error fetching courses', error)
      })
  }, [])
  if (!coursesData) {
    return <Loader/>
  }

  const displayedCourses = limit
    ? coursesData.slice(0, limit)
    : coursesData


  const handlecourse = (courseId) => {
   console.log(courseId);
   navigate(`/course/${courseId}`)
  }

  // if (coursesData.length === 0) {
  //   return <p className="text-center mt-10">Loading courses...</p>
  // }

  return (
    <div className="container mx-auto px-6 my-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {displayedCourses.map(course => (
          <div
            key={course._id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer"
             onClick={() => handlecourse(course._id)}>
            <img src={course.thumbnail} alt={course.title} className="h-40 w-full object-cover"/>
            <div className="p-4 space-y-2">
              <h3 className="font-semibold text-lg">{course.title}</h3>
              <p className="text-sm text-gray-500">{course.rating}</p>
              <div className="flex justify-between items-center pt-2">
                <span className="text-blue-600 font-bold">
                  {course.price}
                </span>
                <span className="text-sm text-gray-400">
                  📘 {course.type}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default CourseCard
