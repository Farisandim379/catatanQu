import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext'; 
import { useTheme } from '../contexts/ThemeContext'; 
import { useLocale } from '../contexts/LocaleContext'; 

// Impor ikon yang mungkin Anda gunakan
import { LogOut, Archive, Home, Sun, Moon } from 'lucide-react'; 

function Navigation() {
  const { authedUser, onLogout } = useAuth();
  const { theme, toggleTheme } = useTheme(); 
  const { locale, toggleLocale } = useLocale(); 

  if (!authedUser) {
    return null;
  }

  return (
    <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center space-x-8">
          <Link to="/" className="text-xl font-bold text-gray-800 dark:text-gray-200">
            CatatanQu
          </Link>
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/" className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
              <Home size={16} />
              {locale === 'id' ? 'Beranda' : 'Home'}
            </Link>
            <Link to="/archives" className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700">
              <Archive size={16} />
              {locale === 'id' ? 'Arsip' : 'Archive'}
            </Link>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-200 hidden sm:block">
            Halo, {authedUser.name}!
          </span>

          <button onClick={toggleLocale} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700" title="Ganti Bahasa">
            <span className="font-bold text-gray-700 dark:text-gray-300">{locale === 'id' ? 'EN' : 'ID'}</span>
          </button>

          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700" title="Ganti Tema">
            {theme === 'light' ? <Moon className="text-gray-700" size={20} /> : <Sun className="text-yellow-400" size={20} />}
          </button>
          
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            title="Keluar"
            aria-label="Logout"
          >
            <LogOut size={16} />
            <span className="hidden sm:block">{locale === 'id' ? 'Keluar' : 'Logout'}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;