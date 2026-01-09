import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function BookAvailable({ user, setUser, setSelectedBook, books }) {
  const [bookName, setBookName] = useState('');
  const [author, setAuthor] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    
    if (!bookName && !author) {
      setError('Please enter Book Name or Author');
      return;
    }

    setError('');
    setSelectedBook({ bookName, author });
    navigate('/search-results');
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
      
      <h1>Book Availability</h1>
      
      <form onSubmit={handleSearch}>
        <div className="form-group">
          <label>Enter Book Name</label>
          <select value={bookName} onChange={(e) => setBookName(e.target.value)}>
            <option value="">-- Select Book --</option>
            {books.map(book => (
              <option key={book.id} value={book.name}>{book.name}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Enter Author</label>
          <select value={author} onChange={(e) => setAuthor(e.target.value)}>
            <option value="">-- Select Author --</option>
            {[...new Set(books.map(book => book.author))].map(authorName => (
              <option key={authorName} value={authorName}>{authorName}</option>
            ))}
          </select>
        </div>

        {error && <div className="error">{error}</div>}
        
        <button type="submit">Search</button>
        <button type="button" onClick={() => navigate('/transactions')}>Back to Transactions</button>
      </form>
    </div>
  );
}
