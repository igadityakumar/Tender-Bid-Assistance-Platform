import React, { useState } from 'react';
import Header from './components/Header';
import HomePage from './components/HomePage';
import TendersPage from './components/TendersPage';
import TenderDetails from './components/TenderDetails';
import AdminDashboard from './components/AdminDashboard';
import AuctionRoom from './components/AuctionRoom';
import Dashboard from './components/Dashboard';
import AuthModal from './components/AuthModal';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedTenderId, setSelectedTenderId] = useState<string | null>(null);
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showAuctionRoom, setShowAuctionRoom] = useState(false);

  const handleLogin = (userData: any) => {
    setUser(userData);
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
    setSelectedTenderId(null);
    setShowAuctionRoom(false);
  };

  const handleShowLogin = () => {
    setAuthMode('login');
    setShowAuthModal(true);
  };

  const handlePageChange = (page: string) => {
    if (page === 'register') {
      setAuthMode('register');
      setShowAuthModal(true);
    } else if (page === 'login') {
      setAuthMode('login');
      setShowAuthModal(true);
    } else if (page === 'dashboard' && !user) {
      handleShowLogin();
    } else {
      setCurrentPage(page);
      setSelectedTenderId(null);
      setShowAuctionRoom(false);
    }
  };

  const handleViewTender = (tenderId: string) => {
    setSelectedTenderId(tenderId);
    setCurrentPage('tender-details');
  };

  const handleJoinAuction = (auctionLink: string) => {
    setShowAuctionRoom(true);
  };

  const handleLeaveAuction = () => {
    setShowAuctionRoom(false);
  };

  if (showAuctionRoom && selectedTenderId) {
    return (
      <AuctionRoom
        tenderId={selectedTenderId}
        user={user}
        onLeave={handleLeaveAuction}
      />
    );
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'tenders':
        return <TendersPage user={user} onPageChange={handlePageChange} onViewTender={handleViewTender} />;
      case 'tender-details':
        return selectedTenderId ? (
          <TenderDetails
            tenderId={selectedTenderId}
            user={user}
            onBack={() => setCurrentPage('tenders')}
            onJoinAuction={handleJoinAuction}
          />
        ) : (
          <HomePage onPageChange={handlePageChange} />
        );
      case 'dashboard':
        return user ? (
          user.isAdmin ? (
            <AdminDashboard user={user} />
          ) : (
            <Dashboard user={user} />
          )
        ) : (
          <HomePage onPageChange={handlePageChange} />
        );
      case 'services':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
              <p className="text-xl text-gray-600 mb-8">Coming soon...</p>
              <button
                onClick={() => setCurrentPage('home')}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        );
      case 'about':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center max-w-2xl mx-auto px-4">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">About BidAssist</h1>
              <p className="text-xl text-gray-600 mb-8">
                We are India's leading tender assistance platform, helping businesses connect with 
                government and private sector opportunities across the country.
              </p>
              <button
                onClick={() => setCurrentPage('home')}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        );
      case 'contact':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
              <p className="text-xl text-gray-600 mb-8">Get in touch with our team</p>
              <button
                onClick={() => setCurrentPage('home')}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        );
      default:
        return <HomePage onPageChange={handlePageChange} onViewTender={handleViewTender} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {!showAuctionRoom && (
        <Header
          currentPage={currentPage}
          onPageChange={handlePageChange}
          user={user}
          onLogin={handleShowLogin}
          onLogout={handleLogout}
        />
      )}
      
      {renderCurrentPage()}

      {!showAuctionRoom && (
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
          initialMode={authMode}
        />
      )}
    </div>
  );
}

export default App;