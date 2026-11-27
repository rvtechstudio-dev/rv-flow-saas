import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import Overview from './pages/dashboard/Overview';
import RecordsList from './pages/dashboard/RecordsList';
import TeamUsers from './pages/dashboard/TeamUsers';
import Settings from './pages/dashboard/Settings';
import UserProfile from './pages/dashboard/UserProfile';
import Login from './pages/auth/Login';
import axiosInstance from './api/axiosInstance';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('rv_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const verifySession = async () => {
      const token = localStorage.getItem('rv_token');
      if (!token) {
        setCheckingAuth(false);
        return;
      }

      try {
        const res = await axiosInstance.get('/auth/me');
        setCurrentUser(res.data.user);
      } catch {
        localStorage.removeItem('rv_token');
        localStorage.removeItem('rv_user');
        setCurrentUser(null);
      } finally {
        setCheckingAuth(false);
      }
    };

    verifySession();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('rv_token');
    localStorage.removeItem('rv_user');
    setCurrentUser(null);
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-300 flex items-center justify-center text-sm">
        Checking workspace session...
      </div>
    );
  }

  if (!currentUser) {
    return <Login onAuthSuccess={(user) => setCurrentUser(user)} />;
  }

  const isAdmin = currentUser.role === 'Admin';

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          currentUser={currentUser}
        />

        <div className="flex-1 flex flex-col min-w-0">
          <Navbar
            onMenuClick={() => setSidebarOpen(true)}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            currentUser={currentUser}
            onLogout={handleLogout}
          />

          <main className="flex-1 p-4 sm:p-6">
            <Routes>
              <Route
                path="/"
                element={<Overview searchQuery={searchQuery} currentUser={currentUser} />}
              />
              <Route
                path="/records"
                element={<RecordsList searchQuery={searchQuery} currentUser={currentUser} />}
              />
              <Route
                path="/profile"
                element={<UserProfile currentUser={currentUser} />}
              />
              <Route
                path="/team"
                element={
                  isAdmin ? (
                    <TeamUsers searchQuery={searchQuery} />
                  ) : (
                    <Navigate to="/" replace />
                  )
                }
              />
              <Route
                path="/settings"
                element={isAdmin ? <Settings /> : <Navigate to="/" replace />}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}