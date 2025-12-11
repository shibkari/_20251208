import React from 'react';
import { useAppContext } from '../context/AppContext';
import UserDetails from './UserDetails';

const UserProfile = ({ user }) => {
  const { theme } = useAppContext();

  return (
    <div className={`user-card ${theme}`}>
      <h3>{user.name}</h3>
      <UserDetails user={user} />
    </div>
  );
};

export default React.memo(UserProfile);
