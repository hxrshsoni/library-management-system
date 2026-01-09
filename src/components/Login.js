import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Hardcoded users - no Firebase needed
const users = [
  { userId: 'adm', password: 'adm', role: 'admin' },
  { userId: 'user', password: 'user', role: 'user' }
];

export default function Login({ setUser }) {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    const foundUser = users.find(u => u.userId === userId && u.password === password);

    if (foundUser) {
      setUser(foundUser);
      
      if (foundUser.role === 'admin') {
        navigate('/admin-home');
      } else {
        navigate('/user-home');
      }
    } else {
      setError('Invalid User ID or Password');
    }
  };

  return (
    <div className="container">
      <h1>Library Management System</h1>
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>User ID</label>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            required
            placeholder="Enter User ID (adm or user)"
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter Password"
          />
        </div>
        {error && <div className="error">{error}</div>}
        <button type="submit">Login</button>
      </form>
      <p style={{ marginTop: '20px', color: '#666', fontSize: '14px' }}>


       <h2>Demo Credentials: Admin (userid: adm/ pass : adm)  | User (user/user) </h2> 


      </p>
    </div>
  );
}
