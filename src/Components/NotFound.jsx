import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className='flex flex-col items-center bg-gray-500 gap-3 ' >
        <h1 className='text-4xl text-red-600'>404</h1>
        <h2 className='text-white'>Page Not Found</h2>
        <p className='text-white'>Sorry the page you are looking for does not exist</p>
                <Link to='/' className='font-semibold text-orange-400 hover:text-green-300'>Back to Home page</Link>
        
    </div>
  )
}

export default NotFound