import React from 'react'
import { SquareCode, Album,BadgePlus  } from 'lucide-react';
import { NavLink,Outlet } from 'react-router-dom';

const NAV = [
    { to: '/skills', label: 'Skills', icon:SquareCode },
    { to: '/performance', label: 'performance', icon:Album },
    { to: '/tags', label: 'tags', icon:BadgePlus },
]

const TopBar = () => (

    <header className='sticky top-0 z-30 bg-white/70 dark:bg-gray-900/70 backdrop-blur border-b border-gray-200 dark:border-white/20'>
        <div className='h-16 flex items-center justify-between px-4 lg:px-6'>
            <div className='flex items-center gap-2'>
                <h1 className='dark:text-gray-200 text-2xl'>Dashboard of portfolio</h1>
            </div>
        </div>
    </header>
        
);

const Sidebar = () => (

    <aside className='w-full md:w-72 bg-gray-100 dark:bg-gray-900 border-r border-gray-200 dark:border-white/20'>
        
        <div className="h-16 px-4 border-b border-gray-200 dark:border-white/20 flex items-center justify-between">
        <div className="flex items-center gap-2">
              
          <span className="font-bold text-gray-800 dark:text-gray-100">Him Admin</span>
        </div>
        
      </div>
        <nav className="px-3 py-3 flex flex-col gap-2">
            {NAV.map((item, index) => (
                <NavLink 
                    key={index} 
                    to={item.to} 
                    className={({ isActive }) =>
                    `w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition ${
                            isActive
                            ? "bg-blue-600 text-white"
                            : "text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/5"
                        }`
                    }
                >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                </NavLink>
            ))}
        </nav>
    </aside>
);

const DashBoardLayout = () => {

  return (
    <div className='h-screen bg-gray-50 dark:bg-gray-900'>
        <div className='lg:grid lg:grid-cols-[18rem_1fr] h-screen'>
            <Sidebar />
                <div className="flex flex-col h-screen">
                    <TopBar />
                    <main className="p-4 overflow-auto">
                        {/* Render children or content */}
                        <Outlet />
                    </main>
                </div>
        </div>
    </div>
  )
}

export default DashBoardLayout