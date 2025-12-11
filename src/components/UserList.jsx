import React from 'react';
import { useAppContext } from '../context/AppContext';
import UserProfile from './UserProfile';

const UserList = () => {
  const { users, theme } = useAppContext();

  return (
    <div className={`user-list ${theme}`}>
      <h2>Каталог товарів</h2>
      <p className="user-count">Всього товарів: {users.length}</p>
      <div className="users-grid">
        {users.map((user) => (
          <UserProfile key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
};

export default React.memo(UserList);
