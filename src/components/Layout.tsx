import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BloodRainEffect from './BloodRainEffect';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentUser, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRoleColor = (role?: string) => {
    switch (role) {
      case 'admin': return 'bg-red-500';
      case 'doctor': return 'bg-black/30 backdrop-blur-sm';
      case 'nurse': return 'bg-black/30 backdrop-blur-sm';
      case 'patient': return 'bg-black/30 backdrop-blur-sm';
      default: return 'bg-black/30 backdrop-blur-sm';
    }
  };

  return (
    <div className="min-h-screen bg-futuristic-red diamond-pattern relative overflow-hidden">
      {/* Raining blood effect - entire system - ENHANCED VISIBILITY */}
      <BloodRainEffect />
      <nav className="glass-diamond shadow-lg border-b-2 border-red-500/30 sticky top-0 z-50 backdrop-blur-md relative z-10">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center flex-1 min-w-0">
              <Link to={isAuthenticated ? "/dashboard" : "/"} className="flex items-center space-x-2 sm:space-x-3 group">
                <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-diamond-red rounded-lg rotate-45 group-hover:scale-110 transition-transform flex-shrink-0 border-2 border-red-400 shadow-lg shadow-red-500/50 animate-diamond-shimmer">
                  <svg className="w-4 h-4 sm:w-6 sm:h-6 text-white rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <span className="text-base sm:text-lg md:text-xl font-bold text-diamond-red truncate animate-red-glow">
                <span className="hidden sm:inline">AzureVault</span>
                <span className="sm:hidden">AV</span>
                </span>
              </Link>
            </div>
            
            {isAuthenticated ? (
              <>
              {/* Desktop Menu */}
              <div className="hidden md:flex items-center gap-3 lg:gap-4">
                <div className="flex items-center gap-2 lg:gap-3 px-3 lg:px-4 py-1.5 lg:py-2 bg-black/30 backdrop-blur-sm rounded-lg border border-red-500/20">
                  <div className={`w-2 h-2 rounded-full ${getRoleColor(currentUser?.role)} flex-shrink-0 animate-neon-pulse`}></div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs sm:text-sm font-semibold text-white truncate max-w-[120px] lg:max-w-none">{currentUser?.name}</span>
                    <span className="text-[10px] sm:text-xs text-white capitalize opacity-90">{currentUser?.role}</span>
                  </div>
                </div>
                <button 
                  onClick={handleLogout} 
                  className="flex items-center gap-1.5 lg:gap-2 px-3 lg:px-4 py-1.5 lg:py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg cursor-pointer hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all duration-200 shadow-md hover:shadow-lg text-sm lg:text-base"
                >
                  <svg className="w-3.5 h-3.5 lg:w-4 lg:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span className="hidden lg:inline">Logout</span>
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg text-white hover:bg-red-900/30 transition-colors border border-red-500/20"
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
              </>
            ) : (
              <div className="flex items-center gap-2 sm:gap-3">
                <Link
                  to="/login"
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-black/30 backdrop-blur-sm text-white border border-red-500/30 rounded-lg hover:bg-black/40 hover:border-red-500/50 transition-all text-sm sm:text-base"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-diamond-red text-white rounded-lg hover:bg-red-700 transition-all shadow-lg shadow-red-500/50 hover:shadow-xl text-sm sm:text-base"
                >
                  Register
                </Link>
              </div>
            )}
            </div>

            {/* Mobile Menu for Authenticated Users */}
            {isAuthenticated && mobileMenuOpen && (
              <div className="md:hidden border-t border-red-500/30 py-3 animate-slideIn">
                <div className="flex flex-col gap-3 px-3">
                  <div className="flex items-center gap-3 px-3 py-2 bg-black/30 backdrop-blur-sm rounded-lg border border-red-500/20">
                    <div className={`w-2 h-2 rounded-full ${getRoleColor(currentUser?.role)} animate-neon-pulse`}></div>
                    <div className="flex flex-col min-w-0 flex-1">
                      <span className="text-sm font-semibold text-white truncate">{currentUser?.name}</span>
                      <span className="text-xs text-white capitalize opacity-90">{currentUser?.role}</span>
                    </div>
                  </div>
                  <button 
                    onClick={handleLogout} 
                    className="flex items-center justify-center gap-2 w-full px-3 sm:px-4 py-2 sm:py-2.5 touch-target.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg cursor-pointer hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all duration-200 shadow-md"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>
      <main className="min-h-screen relative z-10">{children}</main>
    </div>
  );
};

export default Layout;
