import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddMembership({ user, setUser, memberships, setMemberships }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [contactNo, setContactNo] = useState('');
  const [contactAddress, setContactAddress] = useState('');
  const [aadharNo, setAadharNo] = useState('');
  const [membershipType, setMembershipType] = useState('6months');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const generateMembershipId = () => {
    const randomNum = Math.floor(Math.random() * 9999) + 1;
    return `MEM${String(randomNum).padStart(4, '0')}`;
  };

  const calculateEndDate = (startDate, type) => {
    const start = new Date(startDate);
    switch(type) {
      case '6months':
        start.setMonth(start.getMonth() + 6);
        break;
      case '1year':
        start.setFullYear(start.getFullYear() + 1);
        break;
      case '2years':
        start.setFullYear(start.getFullYear() + 2);
        break;
      default:
        start.setMonth(start.getMonth() + 6);
    }
    return start.toISOString().split('T')[0];
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!firstName || !lastName || !contactNo || !contactAddress || !aadharNo) {
      setError('All fields are required');
      return;
    }

    const startDate = new Date().toISOString().split('T')[0];
    const endDate = calculateEndDate(startDate, membershipType);

    const newMembership = {
      id: Date.now().toString(),
      membershipId: generateMembershipId(),
      firstName,
      lastName,
      contactNo,
      contactAddress,
      aadharNo,
      startDate,
      endDate,
      membershipType,
      status: 'Active',
      createdAt: new Date().toISOString()
    };

    setMemberships([...memberships, newMembership]);
    setSuccess('Membership added successfully!');
    setError('');
    
    // Reset form
    setTimeout(() => {
      setFirstName('');
      setLastName('');
      setContactNo('');
      setContactAddress('');
      setAadharNo('');
      setMembershipType('6months');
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
      
      <h1>Add Membership</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>First Name *</label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Last Name *</label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Contact Number *</label>
          <input
            type="tel"
            value={contactNo}
            onChange={(e) => setContactNo(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Contact Address *</label>
          <input
            type="text"
            value={contactAddress}
            onChange={(e) => setContactAddress(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Aadhar Card No *</label>
          <input
            type="text"
            value={aadharNo}
            onChange={(e) => setAadharNo(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Membership Duration *</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="membershipType"
                value="6months"
                checked={membershipType === '6months'}
                onChange={(e) => setMembershipType(e.target.value)}
              />
              6 Months
            </label>
            <label>
              <input
                type="radio"
                name="membershipType"
                value="1year"
                checked={membershipType === '1year'}
                onChange={(e) => setMembershipType(e.target.value)}
              />
              1 Year
            </label>
            <label>
              <input
                type="radio"
                name="membershipType"
                value="2years"
                checked={membershipType === '2years'}
                onChange={(e) => setMembershipType(e.target.value)}
              />
              2 Years
            </label>
          </div>
        </div>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        
        <button type="submit">Add Membership</button>
        <button type="button" onClick={() => navigate('/maintenance')}>Back to Maintenance</button>
      </form>
    </div>
  );
}
