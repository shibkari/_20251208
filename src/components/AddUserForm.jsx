import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const AddUserForm = () => {
  const { addUser, theme } = useAppContext();
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    status: 'Active',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.role) {
      addUser(formData);
      setFormData({ name: '', role: '', status: 'Active' });
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className={`add-user-form ${theme}`}>
      <h3>Додати новий товар</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Назва товару"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="role"
          placeholder="Ціна"
          value={formData.role}
          onChange={handleChange}
          required
        />
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="В наявності">В наявності</option>
          <option value="Закінчується">Закінчується</option>
          <option value="Немає в наявності">Немає в наявності</option>
        </select>
        <button type="submit" className="submit-btn">Додати</button>
      </form>
    </div>
  );
};

export default React.memo(AddUserForm);
