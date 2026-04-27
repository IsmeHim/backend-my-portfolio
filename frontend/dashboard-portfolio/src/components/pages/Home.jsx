import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='flex justify-center items-center h-screen bg-gray-50 dark:bg-gray-900'>
        <div className='flex flex-col'>
            <h1 className="text-3xl dark:text-gray-50 font-bold mb-4">
                Welcome to the Home Page
            </h1>
            <Link to="/skills" className="text-3xl text-center text-blue-500 px-4 py-4 border border-blue-500 rounded hover:bg-blue-500 hover:text-white transition shadow-2xl">
                Go to Dashboard
            </Link>
        </div>
    </div>
  )
}

export default Home