import { useNavigate } from 'react-router-dom';

export default function ActiveIssues({ user, setUser, transactions }) {
  const navigate = useNavigate();
  
  // Filter only issued (not returned) transactions
  const activeIssues = transactions.filter(t => t.status === 'Issued');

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
      
      <h1>Active Issues</h1>
      
      {activeIssues.length === 0 ? (
        <p>No active issues found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Serial No Book/Movie</th>
              <th>Name of Book/Movie</th>
              <th>Membership Id</th>
              <th>Date of Issue</th>
              <th>Date of Return</th>
            </tr>
          </thead>
          <tbody>
            {activeIssues.map(transaction => (
              <tr key={transaction.id}>
                <td>{transaction.bookSerialNo}</td>
                <td>{transaction.bookName}</td>
                <td>{transaction.membershipId}</td>
                <td>{transaction.issueDate}</td>
                <td>{transaction.returnDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button onClick={() => navigate('/reports')} style={{ marginTop: '20px' }}>
        Back to Reports
      </button>
    </div>
  );
}
