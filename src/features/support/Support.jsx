import React from 'react'

export default function Support() {
  return (
    <div className="page-content">
      <div className="page-header">
        <h1>پشتیبانی</h1>
        <p>در اینجا می‌توانید با تیم پشتیبانی ما در ارتباط باشید</p>
      </div>
      
      <div className="support-card">
        <h2>راه‌های ارتباطی</h2>
        <div className="support-methods">
          <div className="support-method">
            <span className="support-icon">📧</span>
            <div>
              <h3>ایمیل</h3>
              <p>support@adminz.ir</p>
            </div>
          </div>
          <div className="support-method">
            <span className="support-icon">📱</span>
            <div>
              <h3>تلگرام</h3>
              <p>@adminz_support</p>
            </div>
          </div>
          <div className="support-method">
            <span className="support-icon">💬</span>
            <div>
              <h3>واتساپ</h3>
              <p>+98 912 345 6789</p>
            </div>
          </div>
        </div>
      </div>

      <div className="support-card">
        <h2>سوالات متداول</h2>
        <div className="faq-list">
          <div className="faq-item">
            <h3>چگونه می‌توانم از خدمات استفاده کنم؟</h3>
            <p>برای استفاده از خدمات، ابتدا باید در صفحه خدمات یکی از پلن‌های موجود را انتخاب کنید.</p>
          </div>
          <div className="faq-item">
            <h3>آیا می‌توانم پلن خود را تغییر دهم؟</h3>
            <p>بله، در هر زمان می‌توانید پلن خود را ارتقا یا کاهش دهید.</p>
          </div>
          <div className="faq-item">
            <h3>چگونه محصولات خود را اضافه کنم؟</h3>
            <p>می‌توانید از صفحه محصولات، محصولات خود را به صورت دستی یا از طریق فایل اکسل اضافه کنید.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

