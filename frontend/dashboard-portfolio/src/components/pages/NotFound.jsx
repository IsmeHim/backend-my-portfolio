import { Link } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white px-4">
      <div className="text-center">
        
        {/* ไอคอน */}
        <AlertTriangle className="w-20 h-20 text-red-500 mx-auto animate-pulse" />

        {/* ตัวเลข 404 */}
        <h1 className="text-7xl font-black tracking-wider mt-6">
          404
        </h1>

        {/* ข้อความ */}
        <p className="text-gray-400 text-lg mt-3">
          Oops! The page you're looking for doesn't exist.
        </p>

        {/* ปุ่มกลับหน้าแรก */}
        <Link
          to="/"
          className="mt-8 inline-block bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-white font-semibold transition-all shadow-lg hover:shadow-blue-500/30"
        >
          🔙 Back to Home
        </Link>

      </div>
    </div>
  );
};

export default NotFound;
