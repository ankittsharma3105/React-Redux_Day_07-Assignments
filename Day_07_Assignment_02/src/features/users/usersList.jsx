import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers } from './usersSlice';

const UsersList = () => {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((state) => state.users);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchUsers());
    }
  }, [status, dispatch]);

  const handleReload = () => {
    dispatch(fetchUsers());
  };

  return (
    <>
      <h1>Users Fetched By API using React-Redux</h1>
    <div style={{ padding: '1rem' }}>

      <button onClick={handleReload}>Reload Users</button>

      <h3>Total Users: {list.length}</h3>

      {status === 'loading' && <p>Loading users...</p>}
      {status === 'failed' && <p style={{ color: 'red' }}>Error: {error}</p>}

      {status === 'succeeded' && (
        <ul>
          {list.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong> – {user.email}
            </li>
          ))}
        </ul>
      )}
    </div>
    </>
  );
};

export default UsersList;
