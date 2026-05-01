import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UsersList from './pages/UsersList';
import UserDetails from './pages/UserDetails';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UsersList />} />
        <Route path="/user/:id" element={<UserDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
