import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function IssueRequests({ user, setUser, issueRequests, setIssueRequests }) {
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

  const handleFulfill = (requestId) => {
    const today = new Date().toISOString().split('T')[0];
    const updatedRequests = issueRequests.map(req =>
      req.id === requestId
        ? { ...req, requestFulfilledDate: today, status: 'Fulfilled' }
        : req
    );
    setIssueRequests(updatedRequests);
    alert('Request marked as fulfilled!');
  };

  return (
    <div className="container">
      <button className="logout-btn" onClick={handleLogout}>Log Out</button>
      <button className="home-btn" onClick={handleHome}>Home</button>
      
      <h1>Issue Requests</h1>
      
      {issueRequests.length === 0 ? (
        <p>No pending issue requests</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Membership Id</th>
              <th>Name of Book/Movie</th>
              <th>Requested Date</th>
              <th>Request Fulfilled Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {issueRequests.map(request => (
              <tr key={request.id}>
                <td>{request.membershipId}</td>
                <td>{request.bookName}</td>
                <td>{request.requestedDate}</td>
                <td>{request.requestFulfilledDate || '-'}</td>
                <td>
                  {!request.requestFulfilledDate && (
                    <button 
                      onClick={() => handleFulfill(request.id)}
                      style={{ padding: '5px 10px', fontSize: '12px' }}
                    >
                      Mark Fulfilled
                    </button>
                  )}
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
