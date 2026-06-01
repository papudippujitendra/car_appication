import React from 'react';
import { Link } from 'react-router-dom';
import { Car, User, Menu, Moon, Sun } from 'lucide-react';
import { useStore } from '../../store/useStore';

export const Navbar = () => {
  const { currentUser, theme, toggleTheme } = useStore();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="bg-white dark:bg-secondary border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <Car className="h-8 w-8 text-primary-600" />
              <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white">CarShare</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/browse" className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors">Browse Cars</Link>
            <Link to="/how-it-works" className="text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors">How it Works</Link>
            
            <button onClick={toggleTheme} className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-gray-300" />}
            </button>

            {currentUser ? (
              <div className="flex items-center gap-4">
                <Link to="/dashboard" className="text-gray-600 dark:text-gray-300 hover:text-primary-600 font-medium">Dashboard</Link>
                <Link to="/profile" className="flex items-center gap-2">
                  <img src={currentUser.avatar} alt="Profile" className="w-8 h-8 rounded-full border border-gray-200" />
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-gray-600 dark:text-gray-300 font-medium">Log in</Link>
                <Link to="/register" className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-xl font-medium transition-colors">Sign up</Link>
              </div>
            )}
          </div>

          <div className="flex items-center md:hidden gap-4">
            <button onClick={toggleTheme} className="p-2 text-gray-500">
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-gray-300" />}
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-500 hover:text-gray-700">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-secondary px-4 py-4 space-y-4">
          <Link to="/browse" className="block text-gray-600 dark:text-gray-300">Browse Cars</Link>
          <Link to="/how-it-works" className="block text-gray-600 dark:text-gray-300">How it Works</Link>
          {currentUser ? (
            <>
              <Link to="/dashboard" className="block text-gray-600 dark:text-gray-300">Dashboard</Link>
              <Link to="/profile" className="block text-gray-600 dark:text-gray-300">Profile</Link>
            </>
          ) : (
            <>
              <Link to="/login" className="block text-gray-600 dark:text-gray-300">Log in</Link>
              <Link to="/register" className="block text-primary-600 font-medium">Sign up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};
