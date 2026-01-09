import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import './App.css';
import Login from './components/Login';
import AdminHome from './components/AdminHome';
import UserHome from './components/UserHome';
import Transactions from './components/Transactions';
import BookAvailable from './components/BookAvailable';
import SearchResults from './components/SearchResults';
import BookIssue from './components/BookIssue';
import ReturnBook from './components/ReturnBook';
import PayFine from './components/PayFine';
import Reports from './components/Reports';
import MasterListBooks from './components/MasterListBooks';
import Maintenance from './components/Maintenance';
import AddBook from './components/AddBook';
import AddMembership from './components/AddMembership';
import UpdateMembership from './components/UpdateMembership';
import UpdateBook from './components/UpdateBook';
import UserManagement from './components/UserManagement';
import MasterListMovies from './components/MasterListMovies';
import MasterListMemberships from './components/MasterListMemberships';
import ActiveIssues from './components/ActiveIssues';
import OverdueReturns from './components/OverdueReturns';
import IssueRequests from './components/IssueRequests';


// Initial dummy data
const initialBooks = [
  {
    id: '1',
    serialNo: 'SCB000001',
    name: 'Introduction to Physics',
    author: 'John Doe',
    category: 'Science',
    status: 'Available',
    cost: 500,
    procurementDate: '2026-01-01'
  },
  {
    id: '2',
    serialNo: 'ECB000001',
    name: 'Economics 101',
    author: 'Jane Smith',
    category: 'Economics',
    status: 'Available',
    cost: 400,
    procurementDate: '2026-01-01'
  },
  {
    id: '3',
    serialNo: 'FCB000001',
    name: 'Harry Potter',
    author: 'J.K. Rowling',
    category: 'Fiction',
    status: 'Available',
    cost: 600,
    procurementDate: '2026-01-01'
  }
];

const initialMemberships = [
  {
    id: '1',
    membershipId: 'MEM001',
    firstName: 'Rahul',
    lastName: 'Sharma',
    contactNo: '9876543210',
    contactAddress: 'Delhi',
    aadharNo: '1234567890',
    startDate: '2026-01-09',
    endDate: '2026-07-09',
    status: 'Active'
  },
  {
    id: '2',
    membershipId: 'MEM002',
    firstName: 'Priya',
    lastName: 'Singh',
    contactNo: '9876543211',
    contactAddress: 'Mumbai',
    aadharNo: '1234567891',
    startDate: '2026-01-01',
    endDate: '2027-01-01',
    status: 'Active'
  }
];

function App() {
  const [user, setUser] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);
  const [returnBookData, setReturnBookData] = useState(null);
  const [books, setBooks] = useState(initialBooks);
  const [memberships, setMemberships] = useState(initialMemberships);
  const [transactions, setTransactions] = useState([]);


  const [users, setUsers] = useState([
    { id: '1', userId: 'adm', password: 'adm', role: 'admin', status: 'Active', name: 'Admin User' },
    { id: '2', userId: 'user', password: 'user', role: 'user', status: 'Active', name: 'Regular User' }
  ]);



  const [issueRequests, setIssueRequests] = useState([
    {
      id: '1',
      membershipId: 'MEM001',
      bookName: 'Advanced Physics',
      requestedDate: '2026-01-05',
      requestFulfilledDate: null,
      status: 'Pending'
    }
  ]);
  

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login setUser={setUser} />} />
        <Route path="/admin-home" element={user?.role === 'admin' ? <AdminHome user={user} setUser={setUser} /> : <Navigate to="/" />} />
        <Route path="/user-home" element={user ? <UserHome user={user} setUser={setUser} /> : <Navigate to="/" />} />
        <Route path="/transactions" element={user ? <Transactions user={user} setUser={setUser} /> : <Navigate to="/" />} />
        <Route path="/book-available" element={user ? <BookAvailable user={user} setUser={setUser} setSelectedBook={setSelectedBook} books={books} /> : <Navigate to="/" />} />
        <Route path="/search-results" element={user ? <SearchResults user={user} setUser={setUser} selectedBook={selectedBook} setSelectedBook={setSelectedBook} books={books} /> : <Navigate to="/" />} />
        <Route path="/book-issue" element={user ? <BookIssue user={user} setUser={setUser} selectedBook={selectedBook} books={books} setBooks={setBooks} memberships={memberships} transactions={transactions} setTransactions={setTransactions} /> : <Navigate to="/" />} />
        <Route path="/return-book" element={user ? <ReturnBook user={user} setUser={setUser} setReturnBookData={setReturnBookData} transactions={transactions} /> : <Navigate to="/" />} />
        <Route path="/pay-fine" element={user ? <PayFine user={user} setUser={setUser} returnBookData={returnBookData} transactions={transactions} setTransactions={setTransactions} books={books} setBooks={setBooks} /> : <Navigate to="/" />} />
        <Route path="/reports" element={user ? <Reports user={user} setUser={setUser} /> : <Navigate to="/" />} />
        <Route path="/master-list-books" element={user ? <MasterListBooks user={user} setUser={setUser} books={books} /> : <Navigate to="/" />} />
        <Route path="/maintenance" element={user?.role === 'admin' ? <Maintenance user={user} setUser={setUser} /> : <Navigate to="/" />} />
        <Route path="/add-book" element={user?.role === 'admin' ? <AddBook user={user} setUser={setUser} books={books} setBooks={setBooks} /> : <Navigate to="/" />} />
        <Route path="/add-membership" element={user?.role === 'admin' ? <AddMembership user={user} setUser={setUser} memberships={memberships} setMemberships={setMemberships} /> : <Navigate to="/" />} />
         
        <Route path="/update-membership" element={user?.role === 'admin' ? <UpdateMembership user={user} setUser={setUser} memberships={memberships} setMemberships={setMemberships} /> : <Navigate to="/" />} />
<Route path="/update-book" element={user?.role === 'admin' ? <UpdateBook user={user} setUser={setUser} books={books} setBooks={setBooks} /> : <Navigate to="/" />} />
<Route path="/user-management" element={user?.role === 'admin' ? <UserManagement user={user} setUser={setUser} users={users} setUsers={setUsers} /> : <Navigate to="/" />} />


<Route path="/master-list-movies" element={user ? <MasterListMovies user={user} setUser={setUser} books={books} /> : <Navigate to="/" />} />
<Route path="/master-list-memberships" element={user ? <MasterListMemberships user={user} setUser={setUser} memberships={memberships} transactions={transactions} /> : <Navigate to="/" />} />
<Route path="/active-issues" element={user ? <ActiveIssues user={user} setUser={setUser} transactions={transactions} /> : <Navigate to="/" />} />
<Route path="/overdue-returns" element={user ? <OverdueReturns user={user} setUser={setUser} transactions={transactions} /> : <Navigate to="/" />} />
<Route path="/issue-requests" element={user ? <IssueRequests user={user} setUser={setUser} issueRequests={issueRequests} setIssueRequests={setIssueRequests} /> : <Navigate to="/" />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;
