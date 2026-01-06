import React, { useState } from 'react'

export default function Services() {
  const [selectedPlan, setSelectedPlan] = useState(null)

  const plans = [
    {
      id: 'basic',
      name: 'پایه',
      price: '99,000',
      features: [
        '۱۰۰۰ توکن رایگان',
        'اتصال به یک کانال',
        'پشتیبانی ایمیل',
        'گزارش‌های پایه'
      ]
    },
    {
      id: 'premium',
      name: 'پرمیوم',
      price: '199,000',
      features: [
        '۵۰۰۰ توکن رایگان',
        'اتصال به ۳ کانال',
        'پشتیبانی ۲۴/۷',
        'گزارش‌های پیشرفته',
        'اتوماسیون پیشرفته'
      ],
      popular: true
    },
    {
      id: 'professional',
      name: 'حرفه‌ای',
      price: '399,000',
      features: [
        '۱۰,۰۰۰ توکن رایگان',
        'اتصال نامحدود',
        'پشتیبانی اختصاصی',
        'گزارش‌های کامل',
        'اتوماسیون کامل',
        'API دسترسی'
      ]
    }
  ]

  const handleSelectPlan = (planId) => {
    setSelectedPlan(planId)
    // In a real app, this would redirect to payment page
    alert(`پلن ${plans.find(p => p.id === planId)?.name} انتخاب شد`)
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>خدمات</h1>
        <p>یکی از پلن‌های زیر را انتخاب کنید</p>
      </div>

      <div className="services-grid">
        {plans.map(plan => (
          <div key={plan.id} className={`service-card ${plan.popular ? 'service-card--popular' : ''}`}>
            {plan.popular && <div className="popular-badge">محبوب</div>}
            <h2>{plan.name}</h2>
            <div className="service-price">
              <span className="price-amount">{plan.price}</span>
              <span className="price-currency">تومان</span>
              <span className="price-period">/ماه</span>
            </div>
            <ul className="service-features">
              {plan.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
            <button 
              className="service-select-btn"
              onClick={() => handleSelectPlan(plan.id)}
            >
              انتخاب پلن
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

