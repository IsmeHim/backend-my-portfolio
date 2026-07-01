import { Link } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Home } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4 py-8">
      {/* Background Elements */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>
        <div className='absolute top-20 right-20 w-72 h-72 bg-red-600/20 rounded-full blur-3xl animate-pulse'></div>
        <div className='absolute bottom-20 left-20 w-72 h-72 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-700'></div>
      </div>

      {/* Content */}
      <div className='relative z-10 text-center max-w-2xl slide-in-up'>
        
        {/* Icon */}
        <div className='flex justify-center mb-6'>
          <div className='w-24 h-24 rounded-2xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center glow-effect shadow-2xl shadow-red-500/50 animate-bounce'>
            <AlertTriangle className='text-white' size={56} />
          </div>
        </div>

        {/* 404 Text */}
        <h1 className='text-9xl md:text-[120px] font-black bg-gradient-to-r from-red-400 via-pink-400 to-red-400 bg-clip-text text-transparent mb-4 leading-none'>
          404
        </h1>

        {/* Error Message */}
        <h2 className='heading-large text-3xl md:text-4xl !mb-3'>
          Page Not Found
        </h2>
        <p className='text-gray-400 text-lg mb-8 max-w-md mx-auto'>
          Oops! The page you're looking for doesn't exist or has been moved. Let's get you back on track.
        </p>

        {/* Description */}
        <div className='card-glass p-6 mb-8'>
          <p className='text-gray-300'>
            The requested resource could not be found. This might have happened because:
          </p>
          <ul className='text-left mt-4 space-y-2 text-gray-400'>
            <li>✗ The URL might be incorrect</li>
            <li>✗ The page has been removed or relocated</li>
            <li>✗ You don't have permission to access it</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className='flex flex-col sm:flex-row gap-4 justify-center'>
          <Link
            to="/"
            className='btn-pink flex items-center justify-center gap-2 py-4 text-lg'
          >
            <Home size={24} />
            Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className='btn-secondary py-4 text-lg flex items-center justify-center gap-2'
          >
            <ArrowLeft size={24} />
            Go Back
          </button>
        </div>

        {/* Footer */}
        <p className='text-gray-500 text-sm mt-12'>
          Error Code: 404 | Need help? Contact support
        </p>
      </div>
    </div>
  );
};

export default NotFound;
