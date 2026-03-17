import React, { useState } from 'react';

const methods = [
  { id: 'card', icon: '💳', name: 'Credit / Debit Card', sub: 'Visa, Mastercard, Amex' },
  { id: 'wallet', icon: '👛', name: 'Digital Wallet', sub: 'PayPal, Apple Pay, Google Pay' },
  { id: 'upi', icon: '📱', name: 'UPI / Net Banking', sub: 'All major banks supported' },
];

export default function Payment({ movie, seats, total, onPay, onBack }) {
  const [selected, setSelected] = useState('card');

  const tax = +(total * 0.18).toFixed(2);
  const convenience = 1.50;
  const grand = +(total + tax + convenience).toFixed(2);

  return (
    <div className="page">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <button className="back-btn" onClick={onBack}>←</button>
        <div>
          <div className="page-title">Make Payment</div>
          <div className="page-subtitle">Complete your booking</div>
        </div>
      </div>

      <div className="payment-layout">
        {/* Payment methods */}
        <div>
          <div className="payment-section-title">Select Payment Method</div>
          {methods.map(m => (
            <div key={m.id} className={`payment-option ${selected === m.id ? 'selected' : ''}`} onClick={() => setSelected(m.id)}>
              <div className="payment-option-icon">{m.icon}</div>
              <div style={{ flex: 1 }}>
                <div className="payment-option-name">{m.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{m.sub}</div>
              </div>
              <div className="payment-option-check">{selected === m.id && '✓'}</div>
            </div>
          ))}

          {selected === 'card' && (
            <div className="card" style={{ padding: 20, marginTop: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="input-group">
                <label className="input-label">Card Number</label>
                <input type="text" placeholder="1234 5678 9012 3456" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div className="input-group">
                  <label className="input-label">Expiry Date</label>
                  <input type="text" placeholder="MM / YY" />
                </div>
                <div className="input-group">
                  <label className="input-label">CVV</label>
                  <input type="text" placeholder="•••" />
                </div>
              </div>
              <div className="input-group">
                <label className="input-label">Cardholder Name</label>
                <input type="text" placeholder="Name on card" />
              </div>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div>
          <div className="card order-card">
            <div className="order-movie-row">
              <div className="order-poster" style={{ background: movie?.bg || 'linear-gradient(135deg,#4c1d95,#831843)' }}>
                {movie?.emoji || '🎬'}
              </div>
              <div>
                <div className="order-title">{movie?.title || 'Doctor Strange'}</div>
                <div className="order-meta">
                  📅 March 22, 2026<br />
                  🕗 08:00 PM &nbsp;•&nbsp; Hall B<br />
                  💺 {seats?.join(', ') || 'C3, C4'}<br />
                  🎟 {seats?.length || 2} ticket(s)
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
              <div className="price-row"><span>Tickets ({seats?.length || 2}×)</span><span>${total || 24}</span></div>
              <div className="price-row"><span>Tax (18%)</span><span>${tax || 4.32}</span></div>
              <div className="price-row"><span>Convenience fee</span><span>${convenience}</span></div>
              <div className="price-row total"><span>Total</span><span>${grand}</span></div>
            </div>
          </div>

          <button className="btn-gradient" style={{ width: '100%', marginTop: 16, padding: '14px' }} onClick={onPay}>
            Pay ${grand} Now
          </button>
        </div>
      </div>
    </div>
  );
}
