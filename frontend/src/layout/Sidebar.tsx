import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/containers/auth/hooks/useAuth';

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navigationItems = [
    { label: 'Dashboard', href: '/dashboard', icon: '📊', roles: ['admin', 'doctor', 'patient'] },
    { label: 'Patients', href: '/patients', icon: '👥', roles: ['admin', 'doctor'] },
    { label: 'Appointments', href: '/appointments', icon: '📅', roles: ['admin', 'doctor', 'patient'] },
    { label: 'Billing', href: '/billing', icon: '💳', roles: ['admin', 'doctor', 'patient'] },
    { label: 'AI Assistant', href: '/ai-assistant', icon: '🤖', roles: ['patient'] },
  ];

  const filteredItems = navigationItems.filter((item) =>
    item.roles.includes(user?.role || '')
  );

  const isActive = (href: string) => location.pathname === href;

  return (
    <aside
      className={`bg-blue-900 text-white transition-all duration-300 sticky top-0 h-screen overflow-y-auto hidden md:block ${
        isCollapsed ? 'w-16' : 'md:w-52 lg:w-64'
      }`}
    >
      <div className="p-4 flex items-center justify-between">
        {!isCollapsed && <h2 className="text-xl font-bold">Menu</h2>}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-blue-800 rounded-lg transition-colors"
        >
          {isCollapsed ? '→' : '←'}
        </button>
      </div>

      <nav className="p-2 md:p-4 space-y-1 md:space-y-2">
        {filteredItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            title={isCollapsed ? item.label : ''}
            className={`flex items-center gap-2 md:gap-4 px-2 md:px-4 py-2 md:py-3 rounded-lg transition-colors text-sm md:text-base ${
              isActive(item.href)
                ? 'bg-blue-600 text-white'
                : 'text-blue-100 hover:bg-blue-800'
            }`}
          >
            <span className="text-lg md:text-xl flex-shrink-0">{item.icon}</span>
            {!isCollapsed && <span className="font-medium truncate">{item.label}</span>}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
