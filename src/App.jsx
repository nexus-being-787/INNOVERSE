import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import RegisterForm from './pages/RegisterForm';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route
            path="/admin"
            element={<div className="text-white p-8 pt-24">Admin Dashboard Coming Soon</div>}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
