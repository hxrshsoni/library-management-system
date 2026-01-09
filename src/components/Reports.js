import { useNavigate } from 'react-router-dom';

export default function Reports({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const handleHome = () => {
    if (user.role === 'admin') {
      navigate('/admin-home');
    } else {
      navigate('/user-home');
    }
  };

  return (
    <div className="container">
      <button className="logout-btn" onClick={handleLogout}>Log Out</button>
      <button className="home-btn" onClick={handleHome}>Home</button>
      
      <h1>Available Reports</h1>
      
      <div className="btn-group">
        <button onClick={() => navigate('/master-list-books')}>Master List of Books</button>
        <button onClick={() => navigate('/master-list-movies')}>Master List of Movies</button>
        <button onClick={() => navigate('/master-list-memberships')}>Master List of Memberships</button>
        <button onClick={() => navigate('/active-issues')}>Active Issues</button>
        <button onClick={() => navigate('/overdue-returns')}>Overdue Returns</button>
        <button onClick={() => navigate('/issue-requests')}>Pending Issue Requests</button>
      </div>
    </div>
  );
}
