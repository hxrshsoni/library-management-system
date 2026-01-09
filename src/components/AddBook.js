import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddBook({ user, setUser, books, setBooks }) {
  const [type, setType] = useState('Book');
  const [name, setName] = useState('');
  const [author, setAuthor] = useState('');
  const [category, setCategory] = useState('Science');
  const [cost, setCost] = useState('');
  const [procurementDate, setProcurementDate] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const generateSerialNo = () => {
    const prefix = {
      'Science': 'SC',
      'Economics': 'EC',
      'Fiction': 'FC',
      'Children': 'CH',
      'Personal Development': 'PD'
    }[category];
    
    const typeCode = type === 'Book' ? 'B' : 'M';
    const randomNum = Math.floor(Math.random() * 9999) + 1;
    return `${prefix}${typeCode}${String(randomNum).padStart(6, '0')}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name || !author || !cost || !procurementDate) {
      setError('All fields are required');
      return;
    }

    const newBooks = [];
    for (let i = 0; i < quantity; i++) {
      newBooks.push({
        id: Date.now().toString() + i,
        serialNo: generateSerialNo(),
        name,
        author,
        category,
        type,
        cost: parseFloat(cost),
        procurementDate,
        status: 'Available',
        createdAt: new Date().toISOString()
      });
    }

    setBooks([...books, ...newBooks]);
    setSuccess(`${quantity} ${type}(s) added successfully!`);
    setError('');
    
    // Reset form
    setTimeout(() => {
      setName('');
      setAuthor('');
      setCost('');
      setProcurementDate('');
      setQuantity(1);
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
      
      <h1>Add Book/Movie</h1>
      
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
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Author/Director *</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Category *</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} required>
            <option value="Science">Science</option>
            <option value="Economics">Economics</option>
            <option value="Fiction">Fiction</option>
            <option value="Children">Children</option>
            <option value="Personal Development">Personal Development</option>
          </select>
        </div>

        <div className="form-group">
          <label>Cost *</label>
          <input
            type="number"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            required
            min="0"
          />
        </div>

        <div className="form-group">
          <label>Date of Procurement *</label>
          <input
            type="date"
            value={procurementDate}
            onChange={(e) => setProcurementDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Quantity/Copies</label>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value))}
            min="1"
          />
        </div>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        
        <button type="submit">Add {type}</button>
        <button type="button" onClick={() => navigate('/maintenance')}>Back to Maintenance</button>
      </form>
    </div>
  );
}
