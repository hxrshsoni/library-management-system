import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PayFine({ user, setUser, returnBookData, transactions, setTransactions, books, setBooks }) {
  const [bookName, setBookName] = useState('');
  const [author, setAuthor] = useState('');
  const [serialNo, setSerialNo] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [actualReturnDate, setActualReturnDate] = useState('');
  const [fineCalculated, setFineCalculated] = useState(0);
  const [finePaid, setFinePaid] = useState(false);
  const [remarks, setRemarks] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (returnBookData) {
      setBookName(returnBookData.bookName);
      setAuthor(returnBookData.author);
      setSerialNo(returnBookData.bookSerialNo);
      setIssueDate(returnBookData.issueDate);
      setReturnDate(returnBookData.returnDate);
      setActualReturnDate(returnBookData.actualReturnDate);
      setRemarks(returnBookData.remarks || '');

      // Calculate fine (Rs. 5 per day)
      const expectedReturn = new Date(returnBookData.returnDate);
      const actualReturn = new Date(returnBookData.actualReturnDate);
      
      if (actualReturn > expectedReturn) {
        const diffTime = actualReturn - expectedReturn;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const fine = diffDays * 5;
        setFineCalculated(fine);
      } else {
        setFineCalculated(0);
      }
    }
  }, [returnBookData]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (fineCalculated > 0 && !finePaid) {
      setError('Please pay the fine before completing return');
      return;
    }

    // Update transaction
    const updatedTransactions = transactions.map(t => 
      t.id === returnBookData.id 
        ? { ...t, actualReturnDate, fine: fineCalculated, finePaid, remarks, status: 'Returned' }
        : t
    );
    setTransactions(updatedTransactions);

    // Update book status back to Available
    const updatedBooks = books.map(book => 
      book.serialNo === serialNo 
        ? { ...book, status: 'Available' }
        : book
    );
    setBooks(updatedBooks);

    alert('Book returned successfully!');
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
      
      <h1>Pay Fine</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Book Name</label>
          <input type="text" value={bookName} readOnly style={{ backgroundColor: '#f0f0f0' }} />
        </div>

        <div className="form-group">
          <label>Author</label>
          <input type="text" value={author} readOnly style={{ backgroundColor: '#f0f0f0' }} />
        </div>

        <div className="form-group">
          <label>Serial No</label>
          <input type="text" value={serialNo} readOnly style={{ backgroundColor: '#f0f0f0' }} />
        </div>

        <div className="form-group">
          <label>Issue Date</label>
          <input type="text" value={issueDate} readOnly style={{ backgroundColor: '#f0f0f0' }} />
        </div>

        <div className="form-group">
          <label>Expected Return Date</label>
          <input type="text" value={returnDate} readOnly style={{ backgroundColor: '#f0f0f0' }} />
        </div>

        <div className="form-group">
          <label>Actual Return Date</label>
          <input type="text" value={actualReturnDate} readOnly style={{ backgroundColor: '#f0f0f0' }} />
        </div>

        <div className="form-group">
          <label>Fine Calculated (Rs. 5 per day)</label>
          <input 
            type="text" 
            value={`₹${fineCalculated}`} 
            readOnly 
            style={{ backgroundColor: '#f0f0f0', fontWeight: 'bold', color: fineCalculated > 0 ? 'red' : 'green' }} 
          />
        </div>

        {fineCalculated > 0 && (
          <div className="form-group">
            <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="checkbox"
                checked={finePaid}
                onChange={(e) => setFinePaid(e.target.checked)}
                style={{ width: 'auto' }}
              />
              Fine Paid
            </label>
          </div>
        )}

        <div className="form-group">
          <label>Remarks (Optional)</label>
          <textarea
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            rows="3"
          />
        </div>

        {error && <div className="error">{error}</div>}
        
        <button type="submit">Confirm</button>
        <button type="button" onClick={() => navigate('/return-book')}>Back</button>
      </form>
    </div>
  );
}
