import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function UpdateMembership({ user, setUser, memberships, setMemberships }) {
  const [membershipNumber, setMembershipNumber] = useState('');
  const [selectedMembership, setSelectedMembership] = useState(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [extensionType, setExtensionType] = useState('6months');
  const [removeChecked, setRemoveChecked] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (membershipNumber) {
      const membership = memberships.find(m => m.membershipId === membershipNumber);
      if (membership) {
        setSelectedMembership(membership);
        setStartDate(membership.startDate);
        setEndDate(membership.endDate);
      } else {
        setSelectedMembership(null);
        setError('Membership not found');
      }
    }
  }, [membershipNumber, memberships]);

  const calculateExtendedDate = (currentEndDate, type) => {
    const end = new Date(currentEndDate);
    switch(type) {
      case '6months':
        end.setMonth(end.getMonth() + 6);
        break;
      case '1year':
        end.setFullYear(end.getFullYear() + 1);
        break;
      case '2years':
        end.setFullYear(end.getFullYear() + 2);
        break;
      default:
        end.setMonth(end.getMonth() + 6);
    }
    return end.toISOString().split('T')[0];
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!membershipNumber) {
      setError('Please enter Membership Number');
      return;
    }

    if (!selectedMembership) {
      setError('Membership not found');
      return;
    }

    if (removeChecked) {
      // Remove membership
      const updatedMemberships = memberships.map(m => 
        m.membershipId === membershipNumber 
          ? { ...m, status: 'Inactive' }
          : m
      );
      setMemberships(updatedMemberships);
      setSuccess('Membership cancelled successfully!');
    } else {
      // Extend membership
      const newEndDate = calculateExtendedDate(endDate, extensionType);
      const updatedMemberships = memberships.map(m => 
        m.membershipId === membershipNumber 
          ? { ...m, endDate: newEndDate }
          : m
      );
      setMemberships(updatedMemberships);
      setSuccess(`Membership extended until ${newEndDate}`);
    }

    setError('');
    
    // Reset form
    setTimeout(() => {
      setMembershipNumber('');
      setSelectedMembership(null);
      setStartDate('');
      setEndDate('');
      setExtensionType('6months');
      setRemoveChecked(false);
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
      
      <h1>Update Membership</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Membership Number *</label>
          <select 
            value={membershipNumber} 
            onChange={(e) => setMembershipNumber(e.target.value)}
            required
          >
            <option value="">-- Select Membership --</option>
            {memberships.map(member => (
              <option key={member.id} value={member.membershipId}>
                {member.membershipId} - {member.firstName} {member.lastName}
              </option>
            ))}
          </select>
        </div>

        {selectedMembership && (
          <>
            <div className="form-group">
              <label>Member Name</label>
              <input
                type="text"
                value={`${selectedMembership.firstName} ${selectedMembership.lastName}`}
                readOnly
                style={{ backgroundColor: '#f0f0f0' }}
              />
            </div>

            <div className="form-group">
              <label>Start Date</label>
              <input
                type="text"
                value={startDate}
                readOnly
                style={{ backgroundColor: '#f0f0f0' }}
              />
            </div>

            <div className="form-group">
              <label>Current End Date</label>
              <input
                type="text"
                value={endDate}
                readOnly
                style={{ backgroundColor: '#f0f0f0' }}
              />
            </div>

            <div className="form-group">
              <label>Membership Extension (Default: 6 months)</label>
              <div className="radio-group">
                <label>
                  <input
                    type="radio"
                    name="extensionType"
                    value="6months"
                    checked={extensionType === '6months'}
                    onChange={(e) => setExtensionType(e.target.value)}
                    disabled={removeChecked}
                  />
                  6 Months
                </label>
                <label>
                  <input
                    type="radio"
                    name="extensionType"
                    value="1year"
                    checked={extensionType === '1year'}
                    onChange={(e) => setExtensionType(e.target.value)}
                    disabled={removeChecked}
                  />
                  1 Year
                </label>
                <label>
                  <input
                    type="radio"
                    name="extensionType"
                    value="2years"
                    checked={extensionType === '2years'}
                    onChange={(e) => setExtensionType(e.target.value)}
                    disabled={removeChecked}
                  />
                  2 Years
                </label>
              </div>
            </div>

            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <input
                  type="checkbox"
                  checked={removeChecked}
                  onChange={(e) => setRemoveChecked(e.target.checked)}
                  style={{ width: 'auto' }}
                />
                Membership Remove
              </label>
            </div>
          </>
        )}

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        
        <button type="submit">Update Membership</button>
        <button type="button" onClick={() => navigate('/maintenance')}>Back to Maintenance</button>
      </form>
    </div>
  );
}
