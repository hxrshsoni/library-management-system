import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ReturnBook({ user, setUser, setReturnBookData, transactions }) {
  const [bookName, setBookName] = useState('');
  const [author, setAuthor] = useState('');
  const [serialNo, setSerialNo] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [actualReturnDate, setActualReturnDate] = useState('');
  const [remarks, setRemarks] = useState('');
  const [issuedTransactions, setIssuedTransactions] = useState([]);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const issued = transactions.filter(t => t.status === 'Issued');
    setIssuedTransactions(issued);
    
    const today = new Date().toISOString().split('T')[0];
    setActualReturnDate(today);
  }, [transactions]);

  const handleBookSelect = (e) => {
    const transactionId = e.target.value;
    const transaction = issuedTransactions.find(t => t.id === transactionId);
    
    if (transaction) {
      setSelectedTransaction(transaction);
      setBookName(transaction.bookName);
      setAuthor(transaction.author);
      setSerialNo(transaction.bookSerialNo);
      setIssueDate(transaction.issueDate);
      setReturnDate(transaction.returnDate);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!bookName || !serialNo) {
      setError('Please select a book to return');
      return;
    }

    setReturnBookData({
      ...selectedTransaction,
      actualReturnDate,
      remarks
    });
    
    navigate('/pay-fine');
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
      
      <h1>Return Book</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Select Book to Return *</label>
          <select onChange={handleBookSelect} required>
            <option value="">-- Select Book --</option>
            {issuedTransactions.map(transaction => (
              <option key={transaction.id} value={transaction.id}>
                {transaction.bookName} - {transaction.bookSerialNo}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Book Name</label>
          <input type="text" value={bookName} readOnly style={{ backgroundColor: '#f0f0f0' }} />
        </div>

        <div className="form-group">
          <label>Author (Non-editable)</label>
          <input type="text" value={author} readOnly style={{ backgroundColor: '#f0f0f0' }} />
        </div>

        <div className="form-group">
          <label>Serial No *</label>
          <input type="text" value={serialNo} readOnly style={{ backgroundColor: '#f0f0f0' }} />
        </div>

        <div className="form-group">
          <label>Issue Date (Non-editable)</label>
          <input type="text" value={issueDate} readOnly style={{ backgroundColor: '#f0f0f0' }} />
        </div>

        <div className="form-group">
          <label>Expected Return Date</label>
          <input
            type="date"
            value={returnDate}
            onChange={(e) => setReturnDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Actual Return Date</label>
          <input
            type="date"
            value={actualReturnDate}
            onChange={(e) => setActualReturnDate(e.target.value)}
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
        
        <button type="submit">Confirm Return</button>
        <button type="button" onClick={() => navigate('/transactions')}>Cancel</button>
      </form>
    </div>
  );
}
