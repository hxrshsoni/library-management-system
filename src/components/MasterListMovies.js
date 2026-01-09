import { useNavigate } from 'react-router-dom';

export default function MasterListMovies({ user, setUser, books }) {
  const navigate = useNavigate();
  
  // Filter only movies
  const movies = books.filter(book => book.type === 'Movie');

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
      
      <h1>Master List of Movies</h1>
      
      {movies.length === 0 ? (
        <p>No movies found in the library</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Serial No</th>
              <th>Name of Movie</th>
              <th>Director Name</th>
              <th>Category</th>
              <th>Status</th>
              <th>Cost</th>
              <th>Procurement Date</th>
            </tr>
          </thead>
          <tbody>
            {movies.map(movie => (
              <tr key={movie.id}>
                <td>{movie.serialNo}</td>
                <td>{movie.name}</td>
                <td>{movie.author}</td>
                <td>{movie.category}</td>
                <td>{movie.status}</td>
                <td>₹{movie.cost}</td>
                <td>{movie.procurementDate}</td>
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
