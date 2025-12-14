import React, { useState, useEffect } from 'react';
import { Home } from './pages/Home';
import { Vip } from './pages/Vip';
import { Team } from './pages/Team';
import { Mine } from './pages/Mine';
import { Markets } from './pages/Markets';
import { Deposit } from './pages/Deposit';
import { Withdraw } from './pages/Withdraw';
import { History } from './pages/History';
import { Support } from './pages/Support';
import { Settings } from './pages/Settings';
import { Notifications } from './pages/Notifications';
import { AdminDashboard } from './pages/AdminDashboard';
import { Login } from './pages/Login';
import { Layout } from './components/Layout';
import { ChatWidget } from './components/ChatWidget';
import { User } from './types';
import { LanguageProvider } from './contexts/LanguageContext';

function AppContent() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('home');
  const [currentView, setCurrentView] = useState('main'); 
  
  useEffect(() => {
    const savedUser = localStorage.getItem('promo_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLoginSuccess = (loggedUser: User) => {
      setUser(loggedUser);
      localStorage.setItem('promo_user', JSON.stringify(loggedUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('promo_user');
    setCurrentView('main');
    setActiveTab('home');
  };

  const handleUpdateUser = (updatedUser: User) => {
      setUser(updatedUser);
      localStorage.setItem('promo_user', JSON.stringify(updatedUser));
  };

  const navigateTo = (view: string) => {
    setCurrentView(view);
  };

  const handleBack = () => {
    setCurrentView('main');
  };

  if (!user) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  // Admin View
  if (user.isAdmin) {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  // Router Logic for Standard Users
  if (currentView !== 'main') {
    switch (currentView) {
      case 'deposit': return <Deposit onBack={handleBack} />;
      case 'withdraw': return <Withdraw onBack={handleBack} />;
      case 'history': return <History onBack={handleBack} />;
      case 'support': return <Support onBack={handleBack} />;
      case 'markets': return <Markets onBack={handleBack} />; 
      case 'settings': return <Settings user={user} onBack={handleBack} onUpdateUser={handleUpdateUser} />;
      case 'notifications': return <Notifications onBack={handleBack} />;
      default: return <Home onNavigate={navigateTo} />;
    }
  }

  // Main Tab Logic
  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home onNavigate={navigateTo} />;
      case 'vip': return <Vip />;
      case 'markets': return <Markets onBack={handleBack} />;
      case 'team': return <Team user={user} />;
      case 'mine': return <Mine user={user} onLogout={handleLogout} onNavigate={navigateTo} />;
      default: return <Home onNavigate={navigateTo} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
      <ChatWidget />
    </Layout>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}