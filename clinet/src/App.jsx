import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import { UnreadProvider } from './context/UnreadProvider';
import AdminDashboard from './pages/AdminDashboard';
import Chat from './pages/Chat';
import Home from './pages/Home';
import Login from './pages/Login';
import Matches from './pages/Matches';
import Pricing from './pages/Pricing';
import Profile from './pages/Profile';
import SearchUsers from './pages/SearchUsers';
import Signup from './pages/Signup';
import SwipeDeck from './pages/SwipeDeck';

function App() {
  return (
    <BrowserRouter>
      <UnreadProvider>
        <Navbar />
        <ToastContainer position="top-right" autoClose={3000} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<SwipeDeck />} />
          <Route path="/search" element={<SearchUsers />} />
          <Route path="/matches" element={<Matches />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/chat/:matchId" element={<Chat />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/login" element={<AdminDashboard />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </UnreadProvider>
    </BrowserRouter>
  );
}

export default App;
