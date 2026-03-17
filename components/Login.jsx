import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-left-logo">🎬</div>
        <div className="login-left-title">MovieHive</div>
        <div className="login-left-sub">Your ultimate destination for booking movie tickets online.</div>
        <div className="login-features">
          <div className="login-feature">
            <div className="login-feature-icon">🎟</div>
            Instant ticket booking
          </div>
          <div className="login-feature">
            <div className="login-feature-icon">💺</div>
            Choose your perfect seat
          </div>
          <div className="login-feature">
            <div className="login-feature-icon">📱</div>
            Digital tickets on the go
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-form-box">
          <div className="login-form-title">Welcome back 👋</div>
          <div className="login-form-sub">Sign in to your account to continue</div>

          <div className="login-form">
            <div className="input-group">
              <label className="input-label">Email address</label>
              <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="input-group">
              <label className="input-label">Password</label>
              <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            <div className="forgot">Forgot password?</div>
            <button className="btn-gradient" onClick={onLogin}>Sign In</button>
          </div>

          <div className="login-divider" style={{ margin: '20px 0' }}>or continue with</div>

          <div className="social-btns">
            <button className="social-btn">G &nbsp;Google</button>
            <button className="social-btn">f &nbsp;Facebook</button>
          </div>

          <div className="login-footer" style={{ marginTop: 24 }}>
            Don't have an account? <span onClick={onLogin}>Sign up free</span>
          </div>
        </div>
      </div>
    </div>
  );
}
