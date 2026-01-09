import { useNavigate } from 'react-router-dom';

export default function Transactions({ user, setUser }) {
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
      
      <h1>Transactions</h1>
      
      <div className="btn-group">
        <button onClick={() => navigate('/book-available')}>Is book available?</button>
        <button onClick={() => navigate('/book-issue')}>Issue book?</button>
        <button onClick={() => navigate('/return-book')}>Return book?</button>
      </div>
    </div>
  );
}
