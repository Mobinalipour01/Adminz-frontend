import React, { useState } from 'react'

export default function ExtraServices() {
  const [connectedServices, setConnectedServices] = useState({
    alopeyk: false,
    tipax: false,
    post: false
  })

  const services = [
    {
      id: 'tokens',
      name: 'توکن اضافی',
      description: 'خرید توکن اضافی برای استفاده بیشتر از سرویس',
      price: '10,000',
      unit: 'تومان / ۱۰۰۰ توکن'
    },
    {
      id: 'alopeyk',
      name: 'سرویس آلوپیک',
      description: 'اتصال به سرویس پست آلوپیک برای ارسال مرسولات',
      price: 'رایگان',
      unit: 'اتصال'
    },
    {
      id: 'tipax',
      name: 'سرویس تیپاکس',
      description: 'اتصال به سرویس پست تیپاکس برای ارسال مرسولات',
      price: 'رایگان',
      unit: 'اتصال'
    },
    {
      id: 'post',
      name: 'سرویس پست',
      description: 'اتصال به سرویس پست ایران برای ارسال مرسولات',
      price: 'رایگان',
      unit: 'اتصال'
    }
  ]

  const handleServiceAction = (serviceId) => {
    if (serviceId === 'tokens') {
      // Redirect to token purchase
      alert('در حال انتقال به صفحه خرید توکن...')
    } else {
      // Toggle connection
      setConnectedServices(prev => ({
        ...prev,
        [serviceId]: !prev[serviceId]
      }))
      alert(connectedServices[serviceId] ? 'سرویس قطع شد' : 'سرویس متصل شد')
    }
  }

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>خدمات اضافی</h1>
        <p>خدمات و ویژگی‌های اضافی برای بهبود عملکرد شما</p>
      </div>

      <div className="extra-services-grid">
        {services.map(service => (
          <div key={service.id} className="extra-service-card">
            <h3>{service.name}</h3>
            <p className="service-description">{service.description}</p>
            <div className="service-pricing">
              <span className="service-price">{service.price}</span>
              <span className="service-unit">{service.unit}</span>
            </div>
            <button 
              className={`service-action-btn ${connectedServices[service.id] ? 'connected' : ''}`}
              onClick={() => handleServiceAction(service.id)}
            >
              {service.id === 'tokens' 
                ? 'خرید توکن' 
                : connectedServices[service.id] 
                  ? 'قطع اتصال' 
                  : 'اتصال سرویس'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

