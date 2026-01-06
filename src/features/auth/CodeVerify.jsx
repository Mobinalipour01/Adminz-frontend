import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function CodeVerify({ setUser, setIsAuthenticated }) {
  const [code, setCode] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const p = sessionStorage.getItem('auth_phone') || ''
    setPhone(p)
    if (!p) {
      setError('شماره تماسی یافت نشد. لطفاً دوباره تلاش کنید.')
    }
  }, [])

  const handleVerify = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const expected = sessionStorage.getItem('auth_code')
      if (!expected) {
        setError('کدی ارسال نشده است. لطفاً دوباره تلاش کنید.')
        navigate('/phone')
        return
      }

      if (code.trim() === expected) {
        const user = {
          firstName: phone,
          lastName: '',
          displayName: phone,
          phoneNumber: phone,
          email: '',
          jobTitle: 'other'
        }
        setUser(user)
        setIsAuthenticated(true)
        // clear session
        sessionStorage.removeItem('auth_code')
        sessionStorage.removeItem('auth_phone')
      } else {
        setError('کد نامعتبر است. لطفاً دوباره تلاش کنید.')
        setCode('')
      }
    } finally {
      setLoading(false)
    }
  }

  const resend = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const newCode = Math.floor(100000 + Math.random() * 900000).toString()
      sessionStorage.setItem('auth_code', newCode)
      console.log(`Mock SMS resent to ${phone}: code=${newCode}`)
      setError('')
      setCode('')
      alert('کد با موفقیت ارسال شد!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-shell">
      <div className="auth-card">
        <div className="auth-card__header">
          <h1>تأیید کد</h1>
          <p>کد تأیید به شماره {phone || 'شماره تماس شما'} ارسال شد</p>
        </div>
        <form className="auth-card__form" onSubmit={handleVerify}>
          {error && (
            <div style={{
              padding: '12px 14px',
              borderRadius: '8px',
              background: 'rgba(239, 68, 68, 0.12)',
              color: '#ef4444',
              fontSize: '0.9rem',
              border: '1px solid rgba(239, 68, 68, 0.3)'
            }}>
              {error}
            </div>
          )}
          <label>
            کد تأیید
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              maxLength="6"
              disabled={loading}
              required
              autoFocus
            />
          </label>
          <div className="auth-buttons-group" style={{ marginTop: 10 }}>
            <button 
              type="submit" 
              className="verify-btn"
              disabled={loading || code.length !== 6}
            >
              {loading ? 'در حال تأیید...' : 'تأیید کد'}
            </button>
            <button 
              type="button" 
              onClick={resend}
              className="form-actions button secondary"
              style={{ width: '100%' }}
              disabled={loading}
            >
              ارسال مجدد کد
            </button>
          </div>
          <div style={{ marginTop: '16px', textAlign: 'center' }}>
            <Link to="/phone" style={{ color: '#00a6c0', textDecoration: 'none', fontSize: '0.9rem' }}>
              بازگشت به صفحه ورود
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
