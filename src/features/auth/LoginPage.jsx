import React from 'react'
import { Link } from 'react-router-dom'

export default function LoginPage({ setUser, setIsAuthenticated }) {
  return (
    <div className="app-shell">
      <div className="auth-card">
        <div className="auth-card__header">
          <h1>خوش آمدید</h1>
          <p>برای ورود شماره تماس خود را وارد کنید</p>
        </div>
        <div className="auth-card__form">
          <div className="auth-buttons-group">
            <Link to="/phone" style={{ width: '100%', textDecoration: 'none' }}>
              <button 
                type="button" 
                className="phone-login-btn"
                aria-label="ورود با شماره تماس"
              >
               📞 ورود با شماره تماس
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
