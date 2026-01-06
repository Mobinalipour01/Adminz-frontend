import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function PhoneLogin() {
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const formatPhoneNumber = (value) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '')
    
    // If starts with 98, keep it, otherwise add 98
    if (digits.startsWith('98')) {
      return digits.slice(0, 12) // Max 12 digits (98 + 10 digits)
    } else if (digits.startsWith('0')) {
      // If starts with 0, replace with 98
      return '98' + digits.slice(1, 11)
    } else {
      return '98' + digits.slice(0, 10)
    }
  }

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneNumber(e.target.value)
    setPhone(formatted)
  }

  const sendCode = async (e) => {
    e.preventDefault()
    if (!phone.trim() || phone.length < 12) {
      alert('لطفاً شماره تماس معتبر وارد کنید')
      return
    }

    setLoading(true)
    try {
      // Generate a 6-digit code and store temporarily in sessionStorage
      const code = Math.floor(100000 + Math.random() * 900000).toString()
      sessionStorage.setItem('auth_phone', phone)
      sessionStorage.setItem('auth_code', code)

      // In a real app: call your backend or Firebase to send SMS here.
      // Example: await fetch('/api/send-sms', { method: 'POST', body: JSON.stringify({ phone }) })
      console.log(`Mock SMS sent to ${phone}: code=${code}`)
      
      navigate('/verify')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-shell">
      <div className="auth-card">
        <div className="auth-card__header">
          <h1>ورود با شماره تماس</h1>
          <p>شماره تماس خود را وارد کنید تا کد تأیید برای شما ارسال شود</p>
        </div>
        <form className="auth-card__form" onSubmit={sendCode}>
          <label>
            شماره تماس
            <input
              type="tel"
              value={phone}
              onChange={handlePhoneChange}
              placeholder="989123456789"
              disabled={loading}
              required
              maxLength={12}
            />
            <small style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '4px' }}>
              شماره تماس باید با 98 شروع شود (مثال: 989123456789)
            </small>
          </label>
          <div className="auth-buttons-group" style={{ marginTop: 10 }}>
            <button 
              type="submit" 
              className="verify-btn"
              disabled={loading}
            >
              {loading ? 'در حال ارسال...' : 'ارسال کد'}
            </button>
          </div>
          <div style={{ marginTop: '16px', textAlign: 'center' }}>
            <Link to="/" style={{ color: '#00a6c0', textDecoration: 'none', fontSize: '0.9rem' }}>
              بازگشت به صفحه ورود
            </Link>
          </div>
          <div style={{ marginTop: '8px', textAlign: 'center' }}>
            <Link to="/forgot-password" style={{ color: '#00a6c0', textDecoration: 'none', fontSize: '0.9rem' }}>
              رمز عبور را فراموش کرده‌ام
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
