import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function UserManagement({ user, setUser, users, setUsers }) {
  const [userType, setUserType] = useState('new');
  const [selectedUserId, setSelectedUserId] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleUserSelect = (userId) => {
    const selectedUser = users.find(u => u.userId === userId);
    if (selectedUser) {
      setName(selectedUser.name || selectedUser.userId);
      setPassword(selectedUser.password);
      setIsActive(selectedUser.status !== 'Inactive');
      setIsAdmin(selectedUser.role === 'admin');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name) {
      setError('Name is mandatory');
      return;
    }

    if (userType === 'new') {
      // Add new user
      if (!password) {
        setError('Password is required for new user');
        return;
      }

      const newUserId = name.toLowerCase().replace(/\s+/g, '');
      const userExists = users.find(u => u.userId === newUserId);
      
      if (userExists) {
        setError('User already exists');
        return;
      }

      const newUser = {
        id: Date.now().toString(),
        userId: newUserId,
        name,
        password,
        role: isAdmin ? 'admin' : 'user',
        status: isActive ? 'Active' : 'Inactive',
        createdAt: new Date().toISOString()
      };

      setUsers([...users, newUser]);
      setSuccess('User added successfully!');
    } else {
      // Update existing user
      const updatedUsers = users.map(u => 
        u.userId === selectedUserId 
          ? { 
              ...u, 
              name,
              password: password || u.password,
              role: isAdmin ? 'admin' : 'user',
              status: isActive ? 'Active' : 'Inactive'
            }
          : u
      );
      setUsers(updatedUsers);
      setSuccess('User updated successfully!');
    }

    setError('');
    
    // Reset form
    setTimeout(() => {
      setUserType('new');
      setSelectedUserId('');
      setName('');
      setPassword('');
      setIsActive(true);
      setIsAdmin(false);
      setSuccess('');
    }, 2000);
  };

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const handleHome = () => {
    navigate('/admin-home');
  };

  return (
    <div className="container">
      <button className="logout-btn" onClick={handleLogout}>Log Out</button>
      <button className="home-btn" onClick={handleHome}>Home</button>
      
      <h1>User Management</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>User Type *</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="userType"
                value="new"
                checked={userType === 'new'}
                onChange={(e) => setUserType(e.target.value)}
              />
              New User
            </label>
            <label>
              <input
                type="radio"
                name="userType"
                value="existing"
                checked={userType === 'existing'}
                onChange={(e) => setUserType(e.target.value)}
              />
              Existing User
            </label>
          </div>
        </div>

        {userType === 'existing' && (
          <div className="form-group">
            <label>Select User *</label>
            <select 
              value={selectedUserId} 
              onChange={(e) => {
                setSelectedUserId(e.target.value);
                handleUserSelect(e.target.value);
              }}
              required
            >
              <option value="">-- Select User --</option>
              {users.map(u => (
                <option key={u.id} value={u.userId}>
                  {u.userId} ({u.role})
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="form-group">
          <label>Name *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Enter user name"
          />
        </div>

        <div className="form-group">
          <label>Password {userType === 'new' ? '*' : '(Leave blank to keep current)'}</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required={userType === 'new'}
            placeholder="Enter password"
          />
        </div>

        <div className="form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              style={{ width: 'auto' }}
            />
            Active (Uncheck = Inactive)
          </label>
        </div>

        <div className="form-group">
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input
              type="checkbox"
              checked={isAdmin}
              onChange={(e) => setIsAdmin(e.target.checked)}
              style={{ width: 'auto' }}
            />
            Admin (Uncheck = Regular User)
          </label>
        </div>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        
        <button type="submit">{userType === 'new' ? 'Add User' : 'Update User'}</button>
        <button type="button" onClick={() => navigate('/maintenance')}>Back to Maintenance</button>
      </form>
    </div>
  );
}
