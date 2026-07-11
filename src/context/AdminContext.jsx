import { createContext, useContext, useState } from 'react';

const ADMIN_PASSWORD = 'gulshanelectronic786';

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [authError, setAuthError] = useState('');
  const [accessDenied, setAccessDenied] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const login = (password) => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setAuthError('');
      setAccessDenied(false);
      setShowAdminModal(false);
      return true;
    } else {
      setAuthError('Access Denied. Incorrect password.');
      setAccessDenied(true);
      // Reset shake state after animation
      setTimeout(() => setAccessDenied(false), 700);
      return false;
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setAuthError('');
    setAccessDenied(false);
    setActiveTab('dashboard');
  };

  const openAdminModal = () => {
    if (isAuthenticated) {
      setActiveTab('dashboard');
    } else {
      setShowAdminModal(true);
    }
  };

  const closeAdminModal = () => {
    setShowAdminModal(false);
    setAuthError('');
    setAccessDenied(false);
  };

  return (
    <AdminContext.Provider value={{
      isAuthenticated,
      showAdminModal,
      authError,
      accessDenied,
      activeTab,
      setActiveTab,
      login,
      logout,
      openAdminModal,
      closeAdminModal,
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AdminContext);
}
