import React, { useState } from 'react';

const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const COLS = 12;
const BOOKED = ['A2','A5','A9','B3','B7','C1','C6','C10','D4','D8','E2','E7','E11','F3','F5','F9','G2','G6','H4','H8'];
const VIP_ROWS = ['A', 'B'];

function generateSeats() {
  return ROWS.map(row => ({
    row,
    seats: Array.from({ length: COLS }, (_, i) => {
      const id = `${row}${i + 1}`;
      return { id, booked: BOOKED.includes(id), vip: VIP_ROWS.includes(row) };
    }),
  }));
}

const SEAT_PRICE = { normal: 12, vip: 20 };

export default function SeatSelection({ movie, onNext, onBack }) {
  const [selected, setSelected] = useState([]);
  const rows = generateSeats();

  const toggle = (seat) => {
    if (seat.booked) return;
    setSelected(prev => prev.includes(seat.id) ? prev.filter(s => s !== seat.id) : [...prev, seat.id]);
  };

  const total = selected.reduce((sum, id) => sum + (VIP_ROWS.includes(id[0]) ? SEAT_PRICE.vip : SEAT_PRICE.normal), 0);

  const getStatus = (seat) => {
    if (seat.booked) return 'booked';
    if (selected.includes(seat.id)) return 'selected';
    if (seat.vip) return 'vip';
    return 'available';
  };

  return (
    <div className="page">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <button className="back-btn" onClick={onBack}>←</button>
        <div>
          <div className="page-title">Choose Your Seats</div>
          <div className="page-subtitle">{movie?.title || 'Doctor Strange'} &nbsp;•&nbsp; Mar 22 &nbsp;•&nbsp; 08:00 PM &nbsp;•&nbsp; Hall B</div>
        </div>
      </div>

      <div className="seat-layout">
        {/* Seat map */}
        <div className="card" style={{ padding: 28 }}>
          <div className="screen-label">SCREEN</div>
          <div className="seats-grid">
            {rows.map(({ row, seats }) => (
              <div className="seat-row" key={row}>
                <span className="seat-row-label">{row}</span>
                {seats.map((seat, i) => (
                  <React.Fragment key={seat.id}>
                    {i === 6 && <div className="seat-gap" />}
                    <div className={`seat ${getStatus(seat)}`} onClick={() => toggle(seat)} title={seat.id}>
                      {selected.includes(seat.id) ? '✓' : ''}
                    </div>
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>

          <div className="seat-legend" style={{ marginTop: 24 }}>
            <div className="legend-item">
              <div className="legend-dot" style={{ background: '#1a1a2e', border: '1px solid #7c3aed' }} /> Available
            </div>
            <div className="legend-item">
              <div className="legend-dot" style={{ background: 'linear-gradient(135deg,#7c3aed,#ec4899)' }} /> Selected
            </div>
            <div className="legend-item">
              <div className="legend-dot" style={{ background: '#374151' }} /> Booked
            </div>
            <div className="legend-item">
              <div className="legend-dot" style={{ background: 'rgba(251,191,36,0.15)', border: '1px solid #fbbf24' }} /> VIP ($20)
            </div>
          </div>
        </div>

        {/* Summary panel */}
        <div className="seat-panel">
          <div className="card seat-info-card">
            <div className="seat-info-title">Booking Summary</div>
            <div className="seat-info-row"><span>Movie</span><span>{movie?.title || 'Doctor Strange'}</span></div>
            <div className="seat-info-row"><span>Date</span><span>Mar 22, 2026</span></div>
            <div className="seat-info-row"><span>Time</span><span>08:00 PM</span></div>
            <div className="seat-info-row"><span>Hall</span><span>Hall B</span></div>
            <div className="seat-info-divider" />
            <div className="seat-info-row"><span>Selected seats</span><span>{selected.length}</span></div>

            {selected.length > 0 && (
              <div className="selected-seats-list" style={{ marginTop: 10 }}>
                {selected.map(s => <span key={s} className="seat-badge">{s}</span>)}
              </div>
            )}

            <div className="seat-info-divider" />
            <div className="seat-total">
              <span>Total</span>
              <span className="seat-total-price">${total}</span>
            </div>

            <button
              className="btn-gradient"
              style={{ width: '100%', opacity: selected.length === 0 ? 0.5 : 1 }}
              onClick={() => selected.length > 0 && onNext(selected, total)}
            >
              Continue to Payment →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
