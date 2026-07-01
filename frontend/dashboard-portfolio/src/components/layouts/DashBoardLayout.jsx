import React, { useState } from 'react'
import { SquareCode, Album, BadgePlus, Menu, X, LogOut, Home } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';

const NAV = [
    { to: '/skills', label: 'Skills', icon: SquareCode },
    { to: '/performance', label: 'Projects', icon: Album },
    { to: '/tags', label: 'Tags', icon: BadgePlus },
]

const TopBar = ({ toggleSidebar }) => (
    <header className='sticky top-0 z-30 bg-gradient-to-r from-slate-900/95 via-purple-900/95 to-slate-900/95 backdrop-blur border-b border-purple-500/20'>
        <div className='h-20 flex items-center justify-between px-4 lg:px-8'>
            <div className='flex items-center gap-4'>
                <button 
                    onClick={toggleSidebar}
                    className='lg:hidden btn-icon text-2xl'
                >
                    <Menu size={24} />
                </button>
                <div className='flex items-center gap-3'>
                    <div className='w-10 h-10 rounded-lg bg-gradient-to-br from-purple-400 to-cyan-400 flex items-center justify-center glow-effect'>
                        <SquareCode className='text-white' size={24} />
                    </div>
                    <div>
                        <h1 className='heading-large !mb-0 text-xl'>Portfolio Dashboard</h1>
                        <p className='text-xs text-gray-400'>Manage your tech portfolio</p>
                    </div>
                </div>
            </div>
            <div className='flex items-center gap-2'>
                <NavLink 
                    to="/" 
                    className='btn-secondary'
                >
                    <Home size={20} />
                </NavLink>
            </div>
        </div>
    </header>
);

const Sidebar = ({ isOpen, toggleSidebar }) => (
    <aside className={`fixed top-0 left-0 h-screen w-72 bg-gradient-to-b from-slate-900 via-purple-900/50 to-slate-900 border-r border-purple-500/20 backdrop-blur transition-all duration-300 z-40 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        
        {/* Close button for mobile */}
        <button 
            onClick={toggleSidebar}
            className='lg:hidden absolute top-4 right-4 btn-icon'
        >
            <X size={24} />
        </button>

        {/* Logo Section */}
        <div className="h-24 px-6 border-b border-purple-500/20 flex items-center">
            <div className='flex items-center gap-3 w-full'>
                {/* LOGO */}
                <div className='w-10 h-10 rounded-lg bg-gradient-to-br from-purple-400 to-cyan-400 flex items-center justify-center shrink-0 glow-effect'>
                    <SquareCode className='text-white' size={24} />
                </div>
                
                {/* TEXT */}
                <div>
                    <h2 className='font-bold text-white text-base leading-tight'>Tech Admin</h2>
                    <p className='text-xs text-gray-400 mt-0.5'>v1.0</p>
                </div>
            </div>
        </div>

        {/* Navigation */}
        <nav className="px-4 py-6 flex flex-col gap-2">
            {NAV.map((item, index) => (
                <NavLink 
                    key={index} 
                    to={item.to}
                    onClick={toggleSidebar}
                    className={({ isActive }) =>
                        `w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                            isActive
                                ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50 scale-105"
                                : "text-gray-300 hover:bg-white/10 hover:text-white"
                        }`
                    }
                >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                </NavLink>
            ))}
        </nav>

        {/* Footer */}
        <div className='absolute bottom-0 left-0 right-0 p-4 border-t border-purple-500/20'>
            <button className='w-full flex items-center gap-2 justify-center px-4 py-2 btn-secondary hover:text-red-400'>
                <LogOut size={20} />
                <span>Logout</span>
            </button>
            <p className='text-xs text-gray-500 text-center mt-3'>© 2026 Portfolio</p>
        </div>
    </aside>
);

const DashBoardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

    return (
        <div className='min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'>
            <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
            <div className='lg:ml-72 flex flex-col min-h-screen'>
                <TopBar toggleSidebar={toggleSidebar} />
                <main className="flex-1 p-4 lg:p-8 overflow-auto">
                    <div className='max-w-7xl mx-auto'>
                        <Outlet />
                    </div>
                </main>
            </div>
            
            {/* Mobile overlay */}
            {sidebarOpen && (
                <div 
                    className='fixed inset-0 bg-black/50 lg:hidden z-30'
                    onClick={toggleSidebar}
                />
            )}
        </div>
    )
}

export default DashBoardLayout