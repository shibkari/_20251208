import React from 'react';
import { useAppContext } from '../context/AppContext';

const UserDetails = ({ user }) => {
  const { theme } = useAppContext();

  return (
    <div className={`user-details ${theme}`}>
      <p className="user-role">{user.role}</p>
      <p className="user-status">{user.status}</p>
    </div>
  );
};

export default React.memo(UserDetails);
