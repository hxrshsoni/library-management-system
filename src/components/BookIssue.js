import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function BookIssue({ user, setUser, selectedBook, books, setBooks, memberships, transactions, setTransactions }) {
  const [bookName, setBookName] = useState('');
  const [author, setAuthor] = useState('');
  const [membershipId, setMembershipId] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [remarks, setRemarks] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedBook) {
      setBookName(selectedBook.name);
      setAuthor(selectedBook.author);
    }

    const today = new Date().toISOString().split('T')[0];
    setIssueDate(today);
    
    const returnDateCalc = new Date();
    returnDateCalc.setDate(returnDateCalc.getDate() + 15);
    setReturnDate(returnDateCalc.toISOString().split('T')[0]);
  }, [selectedBook]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!bookName || !author || !membershipId || !issueDate || !returnDate) {
      setError('Please fill all required fields');
      return;
    }

    const today = new Date().toISOString().split('T')[0];
    if (issueDate < today) {
      setError('Issue date cannot be less than today');
      return;
    }

    const issueDateObj = new Date(issueDate);
    const returnDateObj = new Date(returnDate);
    const maxReturnDate = new Date(issueDateObj);
    maxReturnDate.setDate(maxReturnDate.getDate() + 15);
    
    if (returnDateObj > maxReturnDate) {
      setError('Return date cannot be more than 15 days from issue date');
      return;
    }

    const newTransaction = {
      id: Date.now().toString(),
      bookSerialNo: selectedBook?.serialNo || 'N/A',
      bookName,
      author,
      membershipId,
      issueDate,
      returnDate,
      actualReturnDate: null,
      fine: 0,
      remarks,
      status: 'Issued',
      createdAt: new Date().toISOString()
    };

    setTransactions([...transactions, newTransaction]);

    if (selectedBook?.id) {
      const updatedBooks = books.map(book => 
        book.id === selectedBook.id ? { ...book, status: 'Issued' } : book
      );
      setBooks(updatedBooks);
    }

    alert('Book issued successfully!');
    navigate('/transactions');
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
      
      <h1>Book Issue</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Enter Book Name *</label>
          <input
            type="text"
            value={bookName}
            onChange={(e) => setBookName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Author (Non-editable)</label>
          <input
            type="text"
            value={author}
            readOnly
            style={{ backgroundColor: '#f0f0f0' }}
          />
        </div>

        <div className="form-group">
          <label>Select Membership *</label>
          <select value={membershipId} onChange={(e) => setMembershipId(e.target.value)} required>
            <option value="">-- Select Member --</option>
            {memberships.map(member => (
              <option key={member.id} value={member.membershipId}>
                {member.membershipId} - {member.firstName} {member.lastName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Issue Date *</label>
          <input
            type="date"
            value={issueDate}
            onChange={(e) => setIssueDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Return Date * (Max 15 days from issue date)</label>
          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Remarks (Optional)</label>
          <textarea
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            rows="3"
          />
        </div>

        {error && <div className="error">{error}</div>}
        
        <button type="submit">Confirm Issue</button>
        <button type="button" onClick={() => navigate('/transactions')}>Cancel</button>
      </form>
    </div>
  );
}
