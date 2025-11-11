import React, { useState } from 'react';
import { Search, Menu, X, Bell, User, ChevronDown } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  user: any;
  onLogin: () => void;
  onLogout: () => void;
}

export default function Header({ currentPage, onPageChange, user, onLogin, onLogout }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const navigation = [
    { name: 'Home', id: 'home' },
    { name: 'Tenders', id: 'tenders' },
    { name: 'Services', id: 'services' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' }
  ];

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center cursor-pointer group" onClick={() => onPageChange('home')}>
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <span className="text-white font-bold text-xl">BA</span>
            </div>
            <div className="ml-3">
              <span className="text-xl font-bold text-slate-900">
                BidAssist
              </span>
              <div className="text-xs text-slate-500 -mt-1">Tender Platform</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`${
                  currentPage === item.id
                    ? 'text-slate-900 bg-slate-100'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                } px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* User Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <button className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all duration-200 relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
                </button>
                
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center space-x-2 p-2 hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    <div className="w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-medium text-slate-700">{user.name}</span>
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  </button>
                  
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-200 py-2 z-50">
                      <button
                        onClick={() => {
                          onPageChange('dashboard');
                          setShowUserMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                      >
                        Dashboard
                      </button>
                      <button
                        onClick={() => {
                          onLogout();
                          setShowUserMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        Sign out
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={onLogin}
                  className="text-slate-700 hover:text-slate-900 transition-colors font-medium"
                >
                  Sign in
                </button>
                <button
                  onClick={() => onPageChange('register')}
                  className="bg-slate-900 text-white px-6 py-2 rounded-lg hover:bg-slate-800 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                >
                  Get started
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-50 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-slate-200 py-4">
            <div className="flex flex-col space-y-2">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onPageChange(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`${
                    currentPage === item.id ? 'text-slate-900 bg-slate-100' : 'text-slate-700'
                  } text-left px-4 py-3 rounded-lg hover:bg-slate-50 transition-colors font-medium`}
                >
                  {item.name}
                </button>
              ))}
              <div className="border-t border-slate-200 pt-4 mt-4">
                {user ? (
                  <div className="flex flex-col space-y-2">
                    <button
                      onClick={() => {
                        onPageChange('dashboard');
                        setIsMenuOpen(false);
                      }}
                      className="text-left px-4 py-3 text-slate-900 hover:bg-slate-100 rounded-lg font-medium"
                    >
                      Dashboard
                    </button>
                    <button
                      onClick={() => {
                        onLogout();
                        setIsMenuOpen(false);
                      }}
                      className="text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg font-medium"
                    >
                      Sign out
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-2">
                    <button
                      onClick={() => {
                        onLogin();
                        setIsMenuOpen(false);
                      }}
                      className="text-left px-4 py-3 text-slate-700 hover:bg-slate-50 rounded-lg font-medium"
                    >
                      Sign in
                    </button>
                    <button
                      onClick={() => {
                        onPageChange('register');
                        setIsMenuOpen(false);
                      }}
                      className="text-left px-4 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 font-medium"
                    >
                      Get started
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}