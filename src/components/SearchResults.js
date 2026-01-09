import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SearchResults({ user, setUser, selectedBook, setSelectedBook, books }) {
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [selectedBookId, setSelectedBookId] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let booksData = [...books];

    if (selectedBook) {
      if (selectedBook.bookName) {
        booksData = booksData.filter(book => 
          book.name.toLowerCase().includes(selectedBook.bookName.toLowerCase())
        );
      }
      if (selectedBook.author) {
        booksData = booksData.filter(book => 
          book.author.toLowerCase().includes(selectedBook.author.toLowerCase())
        );
      }
    }

    setFilteredBooks(booksData);
  }, [selectedBook, books]);

  const handleIssue = () => {
    const book = filteredBooks.find(b => b.id === selectedBookId);
    if (book) {
      setSelectedBook(book);
      navigate('/book-issue');
    } else {
      alert('Please select a book');
    }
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
      
      <h1>Book Availability - Search Results</h1>
      
      {filteredBooks.length === 0 ? (
        <p>No books found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Book Name</th>
              <th>Author Name</th>
              <th>Serial Number</th>
              <th>Available</th>
              <th>Select to Issue</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map(book => (
              <tr key={book.id}>
                <td>{book.name}</td>
                <td>{book.author}</td>
                <td>{book.serialNo}</td>
                <td>{book.status === 'Available' ? 'Y' : 'N'}</td>
                <td>
                  {book.status === 'Available' && (
                    <input
                      type="radio"
                      name="selectedBook"
                      value={book.id}
                      onChange={(e) => setSelectedBookId(e.target.value)}
                    />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div style={{ marginTop: '20px' }}>
        <button onClick={handleIssue}>Issue Selected Book</button>
        <button onClick={() => navigate('/book-available')}>Back to Search</button>
      </div>
    </div>
  );
}
