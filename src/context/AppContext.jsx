import { createContext, useContext, useState } from 'react';

// Створюємо контекст з осмисленими значеннями за замовчуванням
const AppContext = createContext({
  users: [],
  theme: 'light',
  toggleTheme: () => {},
  addUser: () => {},
});

// Провайдер контексту
export const AppProvider = ({ children }) => {
  const [users, setUsers] = useState([
    { id: 1, name: 'Ноутбук Lenovo IdeaPad', role: '15999 грн', status: 'В наявності' },
    { id: 2, name: 'Смартфон Samsung Galaxy A54', role: '14999 грн', status: 'В наявності' },
    { id: 3, name: 'Навушники Sony WH-1000XM5', role: '12499 грн', status: 'Закінчується' },
    { id: 4, name: 'Планшет Apple iPad Air', role: '22999 грн', status: 'В наявності' },
  ]);

  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const addUser = (user) => {
    setUsers((prevUsers) => [...prevUsers, { ...user, id: Date.now() }]);
  };

  const value = {
    users,
    theme,
    toggleTheme,
    addUser,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// Кастомний хук для використання контексту
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
