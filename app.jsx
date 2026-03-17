import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import Login from './components/Login.jsx';
import Home from './components/Home.jsx';
import DateTime from './components/DateTime.jsx';
import SeatSelection from './components/SeatSelection.jsx';
import Payment from './components/Payment.jsx';
import MobileTicket from './components/MobileTicket.jsx';
import './app.css';

const NAV_ITEMS = [
  { icon: '🏠', label: 'Home', screen: 'home' },
  { icon: '🎬', label: 'Movies', screen: 'home' },
  { icon: '🎟', label: 'My Tickets', screen: 'ticket' },
  { icon: '⭐', label: 'Watchlist', screen: 'home' },
  { icon: '👤', label: 'Profile', screen: 'home' },
];

function Sidebar({ screen, onNav, onHome }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🎬</div>
        <span className="sidebar-logo-text">MovieHive</span>
      </div>
      <nav className="sidebar-nav">
        {NAV_ITEMS.map(item => (
          <button
            key={item.label}
            className={`nav-item ${screen === item.screen && item.label === 'Home' ? 'active' : ''}`}
            onClick={() => item.label === 'Home' ? onHome() : null}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <div className="sidebar-user">
        <div className="avatar">M</div>
        <div className="sidebar-user-info">
          <div className="sidebar-user-name">Mahek</div>
          <div className="sidebar-user-role">Member</div>
        </div>
      </div>
    </aside>
  );
}

function Topbar({ title }) {
  return (
    <div className="topbar">
      <div className="topbar-search">
        <span className="topbar-search-icon">🔍</span>
        <input type="text" placeholder="Search movies, genres..." />
      </div>
      <div className="topbar-actions">
        <button className="topbar-btn">🔔</button>
        <button className="topbar-btn">⚙️</button>
        <div className="avatar">M</div>
      </div>
    </div>
  );
}

function App() {
  const [screen, setScreen] = useState('login');
  const [movie, setMovie] = useState(null);
  const [seats, setSeats] = useState([]);
  const [total, setTotal] = useState(0);

  const handleLogin = () => setScreen('home');

  const handleSelectMovie = (m) => { setMovie(m); setScreen('datetime'); };
  const handleDateTimeNext = () => setScreen('seats');
  const handleSeatsNext = (s, p) => { setSeats(s); setTotal(p); setScreen('payment'); };
  const handlePay = () => setScreen('ticket');
  const handleHome = () => { setScreen('home'); setSeats([]); setTotal(0); setMovie(null); };

  if (screen === 'login') return <Login onLogin={handleLogin} />;

  return (
    <div className="app-layout">
      <Sidebar screen={screen} onHome={handleHome} />
      <div className="main-content">
        <Topbar />
        {screen === 'home' && <Home onSelectMovie={handleSelectMovie} />}
        {screen === 'datetime' && <DateTime movie={movie} onNext={handleDateTimeNext} onBack={handleHome} />}
        {screen === 'seats' && <SeatSelection movie={movie} onNext={handleSeatsNext} onBack={() => setScreen('datetime')} />}
        {screen === 'payment' && <Payment movie={movie} seats={seats} total={total} onPay={handlePay} onBack={() => setScreen('seats')} />}
        {screen === 'ticket' && <MobileTicket movie={movie} seats={seats} onHome={handleHome} />}
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
