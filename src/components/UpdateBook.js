import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function UpdateBook({ user, setUser, books, setBooks }) {
  const [type, setType] = useState('Book');
  const [selectedBookId, setSelectedBookId] = useState('');
  const [selectedBook, setSelectedBook] = useState(null);
  const [serialNo, setSerialNo] = useState('');
  const [status, setStatus] = useState('Available');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const filteredBooks = books.filter(book => book.type === type);

  useEffect(() => {
    if (selectedBookId) {
      const book = books.find(b => b.id === selectedBookId);
      if (book) {
        setSelectedBook(book);
        setSerialNo(book.serialNo);
        setStatus(book.status);
        setDate(book.procurementDate);
      }
    }
  }, [selectedBookId, books]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!selectedBookId || !serialNo || !status || !date) {
      setError('All fields are required');
      return;
    }

    const updatedBooks = books.map(book => 
      book.id === selectedBookId 
        ? { ...book, serialNo, status, procurementDate: date }
        : book
    );

    setBooks(updatedBooks);
    setSuccess(`${type} updated successfully!`);
    setError('');
    
    // Reset form
    setTimeout(() => {
      setSelectedBookId('');
      setSelectedBook(null);
      setSerialNo('');
      setStatus('Available');
      setDate('');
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
      
      <h1>Update Book/Movie</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Type *</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="type"
                value="Book"
                checked={type === 'Book'}
                onChange={(e) => setType(e.target.value)}
              />
              Book
            </label>
            <label>
              <input
                type="radio"
                name="type"
                value="Movie"
                checked={type === 'Movie'}
                onChange={(e) => setType(e.target.value)}
              />
              Movie
            </label>
          </div>
        </div>

        <div className="form-group">
          <label>{type} Name *</label>
          <select 
            value={selectedBookId} 
            onChange={(e) => setSelectedBookId(e.target.value)}
            required
          >
            <option value="">-- Select {type} --</option>
            {filteredBooks.map(book => (
              <option key={book.id} value={book.id}>
                {book.name} - {book.author}
              </option>
            ))}
          </select>
        </div>

        {selectedBook && (
          <>
            <div className="form-group">
              <label>Author/Director</label>
              <input
                type="text"
                value={selectedBook.author}
                readOnly
                style={{ backgroundColor: '#f0f0f0' }}
              />
            </div>

            <div className="form-group">
              <label>Serial No *</label>
              <input
                type="text"
                value={serialNo}
                onChange={(e) => setSerialNo(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Status *</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)} required>
                <option value="Available">Available</option>
                <option value="Issued">Issued</option>
                <option value="Damaged">Damaged</option>
                <option value="Lost">Lost</option>
              </select>
            </div>

            <div className="form-group">
              <label>Date *</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
          </>
        )}

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        
        <button type="submit">Update {type}</button>
        <button type="button" onClick={() => navigate('/maintenance')}>Back to Maintenance</button>
      </form>
    </div>
  );
}
