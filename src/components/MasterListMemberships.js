import { useNavigate } from 'react-router-dom';

export default function MasterListMemberships({ user, setUser, memberships, transactions }) {
  const navigate = useNavigate();

  // Calculate pending fine for each member
  const getMemberFine = (membershipId) => {
    const memberTransactions = transactions.filter(
      t => t.membershipId === membershipId && t.status === 'Returned' && t.fine > 0 && !t.finePaid
    );
    return memberTransactions.reduce((sum, t) => sum + t.fine, 0);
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
      
      <h1>List of Active Memberships</h1>
      
      <table>
        <thead>
          <tr>
            <th>Membership Id</th>
            <th>Name of Member</th>
            <th>Contact Number</th>
            <th>Contact Address</th>
            <th>Aadhar Card No</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Status</th>
            <th>Amount Pending (Fine)</th>
          </tr>
        </thead>
        <tbody>
          {memberships.map(member => (
            <tr key={member.id}>
              <td>{member.membershipId}</td>
              <td>{member.firstName} {member.lastName}</td>
              <td>{member.contactNo}</td>
              <td>{member.contactAddress}</td>
              <td>{member.aadharNo}</td>
              <td>{member.startDate}</td>
              <td>{member.endDate}</td>
              <td>{member.status}</td>
              <td>₹{getMemberFine(member.membershipId)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={() => navigate('/reports')} style={{ marginTop: '20px' }}>
        Back to Reports
      </button>
    </div>
  );
}
