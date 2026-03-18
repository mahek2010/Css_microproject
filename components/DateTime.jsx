import React, { useState } from 'react';

const dates = [
  { day: 'Mon', num: '20' }, { day: 'Tue', num: '21' }, { day: 'Wed', num: '22' },
  { day: 'Thu', num: '23' }, { day: 'Fri', num: '24' }, { day: 'Sat', num: '25' }, { day: 'Sun', num: '26' },
];

const times = [
  { time: '10:00 AM', hall: 'Hall A' }, { time: '12:30 PM', hall: 'Hall B' },
  { time: '03:00 PM', hall: 'Hall A' }, { time: '05:45 PM', hall: 'Hall C' },
  { time: '08:00 PM', hall: 'Hall B' }, { time: '10:30 PM', hall: 'Hall A' },
];

export default function DateTime({ movie, onNext, onBack }) {
  const [selectedDate, setSelectedDate] = useState(2);
  const [selectedTime, setSelectedTime] = useState(2);

  return (
    <div className="page">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <button className="back-btn" onClick={onBack}>←</button>
        <div>
          <div className="page-title">Select Date & Time</div>
          <div className="page-subtitle">Choose when you'd like to watch</div>
        </div>
      </div>

      <div className="dt-layout">
        {/* Movie card */}
        <div className="dt-movie-card" style={{ backgroundImage: `url(${movie?.poster})` || 'linear-gradient(135deg,#4c1d95,#831843)', backgroundSize: 'cover' }}>
          <div className="dt-movie-bg">{movie?.emoji}</div>
          <div className="dt-movie-overlay" />
          <div className="dt-movie-info">
            <div className="dt-movie-title">{movie?.title || 'Doctor Strange'}</div>
            <div className="dt-movie-meta">2h 26m &nbsp;•&nbsp; Action, Fantasy &nbsp;•&nbsp; ⭐ {movie?.rating || '8.5'}</div>
          </div>
        </div>

        {/* Picker panel */}
        <div className="dt-panel card" style={{ padding: 24 }}>
          <div className="dt-section-title">Select Date</div>
          <div className="dates-grid" style={{ marginBottom: 28 }}>
            {dates.map((d, i) => (
              <div key={i} className={`date-chip ${selectedDate === i ? 'selected' : ''}`} onClick={() => setSelectedDate(i)}>
                <span className="date-day">{d.day}</span>
                <span className="date-num">{d.num}</span>
              </div>
            ))}
          </div>

          <div className="dt-section-title">Select Showtime</div>
          <div className="times-grid" style={{ marginBottom: 28 }}>
            {times.map((t, i) => (
              <div key={i} className={`time-chip ${selectedTime === i ? 'selected' : ''}`} onClick={() => setSelectedTime(i)}>
                {t.time}
                <small>{t.hall}</small>
              </div>
            ))}
          </div>

          <button className="btn-gradient" style={{ width: '100%' }} onClick={onNext}>
            Reserve Seats →
          </button>
        </div>
      </div>
    </div>
  );
}
