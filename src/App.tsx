import React, { useState } from 'react';
import { AppProvider } from './contexts/AppContext';
import Dashboard from './components/Dashboard';
import StudentLogin from './components/StudentModule/StudentLogin';
import StudentDashboard from './components/StudentModule/StudentDashboard';
import StaffLogin from './components/StaffModule/StaffLogin';
import StaffDashboard from './components/StaffModule/StaffDashboard';

function App() {
  const [currentView, setCurrentView] = useState<'main' | 'student-login' | 'student-dashboard' | 'staff-login' | 'staff-dashboard'>('main');

  const handleSelectModule = (module: 'student' | 'staff') => {
    setCurrentView(module === 'student' ? 'student-login' : 'staff-login');
  };

  const handleStudentLogin = () => {
    setCurrentView('student-dashboard');
  };

  const handleStaffLogin = () => {
    setCurrentView('staff-dashboard');
  };

  const handleLogout = () => {
    setCurrentView('main');
  };

  const handleBackToDashboard = () => {
    setCurrentView('main');
  };

  return (
    <AppProvider>
      <div className="App">
        {currentView === 'main' && (
          <Dashboard onSelectModule={handleSelectModule} />
        )}
        
        {currentView === 'student-login' && (
          <StudentLogin onLogin={handleStudentLogin} onBack={handleBackToDashboard} />
        )}
        
        {currentView === 'student-dashboard' && (
          <StudentDashboard onLogout={handleLogout} />
        )}
        
        {currentView === 'staff-login' && (
          <StaffLogin onLogin={handleStaffLogin} onBack={handleBackToDashboard} />
        )}
        
        {currentView === 'staff-dashboard' && (
          <StaffDashboard onLogout={handleLogout} />
        )}
      </div>
    </AppProvider>
  );
}

export default App;