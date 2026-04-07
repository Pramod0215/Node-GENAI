import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/containers/auth/hooks/useAuth';
import { getInitials } from '@/utils/helpers';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40 border-b border-gray-200">
      <div className="flex items-center justify-between px-3 md:px-6 py-3 md:py-4">
        <Link to="/dashboard" className="text-lg md:text-2xl font-bold text-blue-600 truncate">
          <span className="hidden md:inline">Hospital</span><span className="md:hidden">HMS</span><span className="text-gray-800">MS</span>
        </Link>

        <div className="flex items-center gap-2 md:gap-4 relative">
          <div className="flex items-center gap-1 md:gap-2 px-2 md:px-4 py-2 bg-blue-50 rounded-lg">
            <div className="w-8 md:w-10 h-8 md:h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold text-xs md:text-sm">
              {getInitials(user?.firstName || '', user?.lastName || '')}
            </div>
            <div className="hidden sm:block">
              <p className="text-xs md:text-sm font-semibold text-gray-800 whitespace-nowrap">{user?.firstName}</p>
              <p className="text-xs text-gray-600 capitalize whitespace-nowrap">{user?.role}</p>
            </div>
          </div>

          <button
            onClick={() => setShowMenu(!showMenu)}
            className="text-gray-600 hover:text-gray-800 focus:outline-none p-1 md:p-2 rounded hover:bg-gray-100 transition-colors"
            aria-label="Menu"
          >
            ⋮
          </button>

          {showMenu && (
            <div className="absolute right-0 top-12 md:top-14 bg-white border border-gray-200 rounded-lg shadow-lg min-w-max">
              <Link
                to="/profile"
                className="block px-4 py-2 text-gray-700 hover:bg-blue-50 text-sm border-b border-gray-100"
              >
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 text-sm"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
