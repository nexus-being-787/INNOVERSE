import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';

function App() {
  return (
    <Router>
    <div className="min-h-screen bg-black">
    <Navbar />
    <Routes>
    <Route path="/" element={<HomePage />} />
    {/* You will build these pages later! */}
    <Route path="/register" element={<div className="text-white p-8">Register Page Coming Soon</div>} />
    <Route path="/admin" element={<div className="text-white p-8">Admin Dashboard Coming Soon</div>} />
    </Routes>
    </div>
    </Router>
  );
}

export default App;
