import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Sparkles, Code2, Rocket } from 'lucide-react'

const Home = () => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4 py-8'>
        <div className='max-w-4xl w-full'>
            {/* Animated Background Elements */}
            <div className='absolute inset-0 overflow-hidden pointer-events-none'>
                <div className='absolute top-20 right-20 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl animate-pulse'></div>
                <div className='absolute bottom-20 left-20 w-72 h-72 bg-cyan-600/20 rounded-full blur-3xl animate-pulse delay-700'></div>
            </div>

            {/* Main Content */}
            <div className='relative z-10 text-center slide-in-up'>
                {/* Icon */}
                <div className='flex justify-center mb-8'>
                    <div className='w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-400 via-pink-400 to-cyan-400 flex items-center justify-center glow-effect shadow-2xl shadow-purple-500/50'>
                        <Rocket className='text-white' size={40} />
                    </div>
                </div>

                {/* Heading */}
                <h1 className='heading-tech text-5xl md:text-6xl mb-6 font-extrabold'>
                    Portfolio Management<br />System
                </h1>

                {/* Subheading */}
                <p className='text-gray-300 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed'>
                    Welcome to your <span className='text-gradient font-bold'>professional portfolio dashboard</span>. 
                    Manage your skills, showcase your projects, and organize your achievements with style.
                </p>

                {/* Features Grid */}
                <div className='grid md:grid-cols-3 gap-4 mb-12'>
                    {[
                        { icon: Code2, title: 'Skills Management', desc: 'Organize your technical expertise' },
                        { icon: Sparkles, title: 'Project Showcase', desc: 'Display your best work' },
                        { icon: Zap, title: 'Tag System', desc: 'Categorize with ease' }
                    ].map((feature, idx) => (
                        <div key={idx} className='card-glass p-6 hover:scale-105 transition-all duration-300'>
                            <feature.icon className='w-8 h-8 mx-auto mb-3 text-gradient' />
                            <h3 className='font-bold text-white mb-2'>{feature.title}</h3>
                            <p className='text-sm text-gray-400'>{feature.desc}</p>
                        </div>
                    ))}
                </div>

                {/* CTA Buttons */}
                <div className='flex flex-col sm:flex-row gap-4 justify-center mb-12'>
                    <Link 
                        to="/skills" 
                        className='btn-pink flex items-center justify-center gap-2 py-4 text-lg group'
                    >
                        Get Started
                        <ArrowRight className='group-hover:translate-x-1 transition-transform' size={24} />
                    </Link>
                    <button className='btn-secondary py-4 text-lg'>
                        Learn More
                    </button>
                </div>

                {/* Stats */}
                <div className='grid md:grid-cols-4 gap-4 pt-8 border-t border-purple-500/20'>
                    {[
                        { label: 'Skills', value: '50+' },
                        { label: 'Projects', value: '25+' },
                        { label: 'Tags', value: '100+' },
                        { label: 'Categories', value: '10+' }
                    ].map((stat, idx) => (
                        <div key={idx} className='py-4'>
                            <div className='text-gradient font-bold text-3xl mb-1'>{stat.value}</div>
                            <div className='text-gray-400 text-sm'>{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  )
}

export default Home