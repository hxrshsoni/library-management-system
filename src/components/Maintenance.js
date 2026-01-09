import { useNavigate } from 'react-router-dom';

export default function Maintenance({ user, setUser }) {
  const navigate = useNavigate();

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
      
      <h1>Maintenance - Housekeeping</h1>
      
      <h2>Membership</h2>
      <div className="btn-group">
        <button onClick={() => navigate('/add-membership')}>Add Membership</button>
        <button onClick={() => navigate('/update-membership')}>Update Membership</button>
      </div>

      <h2>Books/Movies</h2>
      <div className="btn-group">
        <button onClick={() => navigate('/add-book')}>Add Book/Movie</button>
        <button onClick={() => navigate('/update-book')}>Update Book/Movie</button>
      </div>

      <h2>User Management</h2>
      <div className="btn-group">
        <button onClick={() => navigate('/user-management')}>User Management</button>
      </div>
    </div>
  );
}
