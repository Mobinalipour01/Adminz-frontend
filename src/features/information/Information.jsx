import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Information({ t = {} }) {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  
  const [formData, setFormData] = useState({
    username: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    businessName: '',
    gender: '',
    categories: [],
    description: ''
  })

  const categoryOptions = [
    { value: 'onlineShop', label: t.onlineShop || 'Online Shop' },
    { value: 'clothesStore', label: t.clothesStore || 'Clothes Store' },
    { value: 'mechanicalToolStore', label: t.mechanicalToolStore || 'Mechanical Tool Store' },
    { value: 'bookStore', label: t.bookStore || 'Book Store' },
    { value: 'onlineInstagramSeller', label: t.onlineInstagramSeller || 'Instagram Seller' },
    { value: 'onlineSocialMediaSeller', label: t.onlineSocialMediaSeller || 'Social Media Seller' },
    { value: 'restaurant', label: t.restaurant || 'Restaurant' },
    { value: 'cafe', label: t.cafe || 'Cafe' },
    { value: 'designer', label: t.designer || 'Designer' },
    { value: 'ecommerce', label: t.ecommerce || 'E-commerce' },
    { value: 'pharmecy', label: t.pharmecy || 'Pharmacy' },
    { value: 'contentCreator', label: t.contentCreator || 'Content Creator' },
    { value: 'cosmeticServices', label: t.cosmeticServices || 'Cosmetic Services' },
    { value: 'other', label: t.other || 'Other' },
  ]

  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'other', label: 'Other' },
    { value: 'prefer-not-to-say', label: 'Prefer not to say' }
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleCategoryToggle = (category) => {
    setFormData(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validation
    if (!formData.username || !formData.firstName || !formData.lastName || 
        !formData.phoneNumber || !formData.businessName) {
      alert('Please fill in all required fields')
      return
    }

    if (formData.categories.length === 0) {
      alert('Please select at least one business category')
      return
    }

    setLoading(true)
    try {
      // Here you would typically send data to your backend
      // Example: await fetch('/api/user/information', { method: 'PUT', body: JSON.stringify(formData) })
      
      console.log('Information updated:', formData)
      
      // Mock success
      setSuccessMessage('✅ Information saved successfully!')
      setTimeout(() => {
        setSuccessMessage('')
      }, 3000)
      
    } catch (error) {
      console.error('Error saving information:', error)
      alert('Error saving information. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    navigate(-1)
  }

  return (
    <div className="page-shell">
      <div className="information-page">
        <div className="information-page__header">
          <h2>👤 {t.clientInformation || 'Client Information'}</h2>
          <p>{t.updateYourBusinessInfo || 'Update your profile and business information'}</p>
        </div>

        {successMessage && (
          <div style={{
            padding: '14px 16px',
            marginBottom: '20px',
            borderRadius: '12px',
            background: 'rgba(34, 197, 94, 0.12)',
            color: '#16a34a',
            border: '1px solid rgba(34, 197, 94, 0.3)',
            fontSize: '0.95rem'
          }}>
            {successMessage}
          </div>
        )}

        <form className="information-form" onSubmit={handleSubmit}>
          
          {/* Personal Information Section */}
          <div className="form-section">
            <h3 className="form-section__title">Personal Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="username">Username *</label>
                <input
                  id="username"
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="Enter your username"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="firstName">First Name *</label>
                <input
                  id="firstName"
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="Enter your first name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name *</label>
                <input
                  id="lastName"
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Enter your last name"
                  required
                />
              </div>
            </div>
          </div>

          {/* Contact Information Section */}
          <div className="form-section">
            <h3 className="form-section__title">Contact Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number *</label>
                <input
                  id="phoneNumber"
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 123-4567"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="gender">Gender</label>
                <select
                  id="gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                >
                  <option value="">Select gender...</option>
                  {genderOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Business Information Section */}
          <div className="form-section">
            <h3 className="form-section__title">Business Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="businessName">Business Name *</label>
                <input
                  id="businessName"
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleInputChange}
                  placeholder="Enter your business name"
                  required
                />
              </div>
            </div>

            {/* Categories Section */}
            <div className="form-group">
              <label>Business Categories * (Select at least one)</label>
              <div className="checkbox-group">
                {categoryOptions.map(category => (
                  <div key={category.value} className="checkbox-item">
                    <input
                      type="checkbox"
                      id={`category-${category.value}`}
                      checked={formData.categories.includes(category.value)}
                      onChange={() => handleCategoryToggle(category.value)}
                    />
                    <label htmlFor={`category-${category.value}`}>
                      {category.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Description Section */}
            <div className="form-group">
              <label htmlFor="description">Business Description</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Tell us about your business..."
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <button 
              type="submit" 
              className="primary"
              disabled={loading}
            >
              {loading ? '⏳ Saving...' : '💾 Save Information'}
            </button>
            <button 
              type="button" 
              className="secondary"
              onClick={handleCancel}
              disabled={loading}
            >
              ❌ Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}