import React from 'react';

function Barcode() {
  const widths = [2,1,3,1,2,1,1,3,2,1,2,3,1,2,1,3,2,1,1,2,3,1,2,1,2,3,1,1,2,3];
  return (
    <div className="barcode">
      <div className="barcode-lines">
        {widths.map((w, i) => (
          <div key={i} className="barcode-line" style={{ width: w * 3, opacity: i % 2 === 0 ? 1 : 0 }} />
        ))}
      </div>
      <div className="barcode-num">2026 0322 0800 4521</div>
    </div>
  );
}

export default function MobileTicket({ movie, seats, onHome }) {
  return (
    <div className="page">
      <div className="page-title">My Ticket</div>
      <div className="page-subtitle">Your booking is confirmed</div>

      <div className="ticket-layout">
        {/* Left: success + actions */}
        <div>
          <div className="ticket-success">
            <div className="success-icon">✓</div>
            <div className="ticket-success-title">Booking Confirmed!</div>
            <div className="ticket-success-sub">
              Your tickets for {movie?.title || 'Doctor Strange'} have been booked successfully.
              <br />A confirmation has been sent to your email.
            </div>
          </div>

          <div className="card" style={{ padding: 24, marginBottom: 16 }}>
            <div style={{ fontWeight: 700, marginBottom: 16 }}>Booking Details</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                ['Movie', movie?.title || 'Doctor Strange'],
                ['Date', 'March 22, 2026'],
                ['Time', '08:00 PM'],
                ['Hall', 'Hall B'],
                ['Seats', (seats || ['C3','C4']).join(', ')],
                ['Tickets', `${(seats || ['C3','C4']).length} ticket(s)`],
              ].map(([label, value]) => (
                <div key={label}>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 4 }}>{label}</div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn-gradient" style={{ flex: 1 }} onClick={onHome}>Back to Home</button>
            <button className="btn-outline" style={{ flex: 1 }}>Download PDF</button>
          </div>
        </div>

        {/* Right: ticket card */}
        <div>
          <div className="ticket-card card">
            <div
              className="ticket-movie-banner"
              style={{ background: movie?.bg || 'linear-gradient(135deg,#4c1d95,#831843)' }}
            >
              {movie?.emoji || '🎬'}
            </div>

            <div className="ticket-body">
              <div className="ticket-movie-title">{movie?.title || 'Doctor Strange'}</div>

              <div className="ticket-info-grid">
                <div className="ticket-info-item"><label>Date</label><span>Mar 22, 2026</span></div>
                <div className="ticket-info-item"><label>Time</label><span>08:00 PM</span></div>
                <div className="ticket-info-item"><label>Hall</label><span>Hall B</span></div>
                <div className="ticket-info-item"><label>Tickets</label><span>{(seats || ['C3','C4']).length}</span></div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>Seats</div>
                <div className="ticket-seats-display">
                  {(seats || ['C3', 'C4']).map(s => <span key={s} className="seat-badge">{s}</span>)}
                </div>
              </div>

              <div className="ticket-divider">
                <div className="ticket-circle" />
                <div className="ticket-circle" />
              </div>

              <Barcode />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
