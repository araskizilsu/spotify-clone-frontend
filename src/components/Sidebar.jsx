import React from 'react';

const Sidebar = ({ currentPage, onPageChange }) => {
  const menuItems = [
    {
      id: 'home',
      label: 'Ana Sayfa',
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.5 12.5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5.67 1.5 1.5 1.5 1.5-.67 1.5-1.5zm0-6c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5.67 1.5 1.5 1.5 1.5-.67 1.5-1.5zm0 12c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5.67 1.5 1.5 1.5 1.5-.67 1.5-1.5z"/>
        </svg>
      )
    },
    {
      id: 'search',
      label: 'Ara',
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24">
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
        </svg>
      )
    },
    {
      id: 'library',
      label: 'Kütüphanen',
      icon: (
        <svg fill="currentColor" viewBox="0 0 24 24">
          <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/>
        </svg>
      )
    }
  ];

  return (
    <div className="sidebar">
      {/* Logo */}
      <div className="p-6">
        <h1 className="text-2xl font-bold gradient-text">MusicApp</h1>
      </div>

      {/* Navigation Menu */}
      <nav className="mt-8">
        {menuItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sidebar-item ${currentPage === item.id ? 'active' : ''}`}
            onClick={() => {
              onPageChange(item.id);
            }}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>

      {/* Divider */}
      <div className="mx-6 my-4 border-t border-gray-700"></div>

      {/* Quick Actions */}
      <div className="px-6">
        <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">
          Hızlı Erişim
        </h3>
        <div className="space-y-2">
          <button onClick={() => onPageChange('library')} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors">
            Beğenilen Şarkılar
          </button>
          <button onClick={() => onPageChange('library')} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors">
            Son Çalınanlar
          </button>
          <button onClick={() => onPageChange('search')} className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-800 rounded-md transition-colors">
            Önerilenler
          </button>
        </div>
      </div>

      {/* User Profile */}
      <div className="mt-auto px-6 py-4">
        <div className="flex items-center space-x-3 p-3 bg-gray-800 rounded-lg">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-semibold">U</span>
          </div>
          <div>
            <p className="text-sm font-medium text-white">Kullanıcı</p>
            <p className="text-xs text-gray-400">Premium</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
