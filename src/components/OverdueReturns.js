import { useNavigate } from 'react-router-dom';

export default function OverdueReturns({ user, setUser, transactions }) {
  const navigate = useNavigate();
  
  // Filter overdue transactions (issued and return date is past)
  const today = new Date();
  const overdueTransactions = transactions.filter(t => {
    if (t.status !== 'Issued') return false;
    const returnDate = new Date(t.returnDate);
    return returnDate < today;
  });

  // Calculate fine for overdue transaction
  const calculateFine = (returnDate) => {
    const expectedReturn = new Date(returnDate);
    const diffTime = today - expectedReturn;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays * 5 : 0;
  };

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
      
      <h1>Overdue Returns</h1>
      
      {overdueTransactions.length === 0 ? (
        <p>No overdue returns found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Serial No Book</th>
              <th>Name of Book</th>
              <th>Membership Id</th>
              <th>Date of Issue</th>
              <th>Expected Return Date</th>
              <th>Fine Calculations</th>
            </tr>
          </thead>
          <tbody>
            {overdueTransactions.map(transaction => (
              <tr key={transaction.id}>
                <td>{transaction.bookSerialNo}</td>
                <td>{transaction.bookName}</td>
                <td>{transaction.membershipId}</td>
                <td>{transaction.issueDate}</td>
                <td>{transaction.returnDate}</td>
                <td style={{ color: 'red', fontWeight: 'bold' }}>
                  ₹{calculateFine(transaction.returnDate)}
                </td>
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
