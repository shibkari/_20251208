import { AppProvider, useAppContext } from './context/AppContext';
import UserList from './components/UserList';
import ThemeToggle from './components/ThemeToggle';
import AddUserForm from './components/AddUserForm';
import { useEffect } from 'react';
import './App.css';

function AppContent() {
  const { theme } = useAppContext();

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Інтернет-магазин</h1>
        <ThemeToggle />
      </header>
      
      <main className="app-main">
        <AddUserForm />
        <UserList />
      </main>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
