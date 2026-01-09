import { useNavigate } from 'react-router-dom';

export default function AdminHome({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <div className="container">
      <button className="logout-btn" onClick={handleLogout}>Log Out</button>
      <h1>Admin Home Page</h1>
      <p>Welcome, {user.userId}!</p>

      <div className="category-info">
        <h3>Product Details</h3>
        <table>
          <thead>
            <tr>
              <th>Code No From</th>
              <th>Code No To</th>
              <th>Category</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>SCB000001</td><td>SCB000004</td><td>Science</td></tr>
            <tr><td>ECB000001</td><td>ECB000004</td><td>Economics</td></tr>
            <tr><td>FCB000001</td><td>FCB000004</td><td>Fiction</td></tr>
            <tr><td>CHB000001</td><td>CHB000004</td><td>Children</td></tr>
            <tr><td>PDB000001</td><td>PDB000004</td><td>Personal Development</td></tr>
          </tbody>
        </table>
      </div>

      <div className="btn-group">
        <button onClick={() => navigate('/maintenance')}>Maintenance</button>
        <button onClick={() => navigate('/reports')}>Reports</button>
        <button onClick={() => navigate('/transactions')}>Transactions</button>
      </div>
    </div>
  );
}
