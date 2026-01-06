import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function Dashboard({ user, t, jobTitleOptions, connectionStatus, simulateIntegration, products, handleStockUpdate, handleProductAdd }) {
  const monthlySalesData = [
    { month: 'دی', sales: 42000, newPurchases: 45 },
    { month: 'بهمن', sales: 38000, newPurchases: 38 },
    { month: 'اسفند', sales: 45000, newPurchases: 52 },
    { month: 'فروردین', sales: 51000, newPurchases: 58 },
    { month: 'اردیبهشت', sales: 48000, newPurchases: 62 },
    { month: 'خرداد', sales: 55000, newPurchases: 68 }
  ]

  const totalSales = monthlySalesData.reduce((sum, item) => sum + item.sales, 0)
  const thisMonthSales = monthlySalesData[monthlySalesData.length - 1].sales
  const thisMonthPurchases = monthlySalesData[monthlySalesData.length - 1].newPurchases
  const lastMonthSales = monthlySalesData[monthlySalesData.length - 2].sales
  const salesGrowth = ((thisMonthSales - lastMonthSales) / lastMonthSales * 100).toFixed(1)

  return (
    <div className="dashboard-content">
      <div className="connection-card">
        <div className="connection-card__header">
          <h2>📷 {t.connectInstagram}</h2>
          <p>{t.connectInstagramDesc}</p>
        </div>
        <div className="connection-actions">
          <button
            type="button"
            className="connect-button"
            disabled={connectionStatus.instagram}
            onClick={() => simulateIntegration('instagram')}
          >
            {connectionStatus.instagram ? t.connected : t.connect}
          </button>
        </div>
      </div>

      <div className="connection-card">
        <div className="connection-card__header">
          <h2>📡 {t.connectTelegram}</h2>
          <p>{t.connectTelegramDesc}</p>
        </div>
        <div className="connection-actions">
          <button
            type="button"
            className="connect-button"
            disabled={connectionStatus.telegram}
            onClick={() => simulateIntegration('telegram')}
          >
            {connectionStatus.telegram ? t.connected : t.connect}
          </button>
        </div>
      </div>

      <div className="connection-card">
        <div className="connection-card__header">
          <h2>💬 {t.connectWhatsApp}</h2>
          <p>{t.connectWhatsAppDesc}</p>
        </div>
        <div className="connection-actions">
          <button
            type="button"
            className="connect-button"
            disabled={connectionStatus.whatsapp}
            onClick={() => simulateIntegration('whatsapp')}
          >
            {connectionStatus.whatsapp ? t.connected : t.connect}
          </button>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-label">{t.totalSales}</div>
          <div className="metric-value">${totalSales.toLocaleString()}</div>
          <div className="metric-helper">{t.yearToDate}</div>
        </div>
        <div className="metric-card metric-card--highlight">
          <div className="metric-label">{t.thisMonthSales}</div>
          <div className="metric-value">${thisMonthSales.toLocaleString()}</div>
          <div className="metric-helper">
            <span className={`metric-trend ${salesGrowth >= 0 ? 'metric-trend--positive' : 'metric-trend--negative'}`}>
              {salesGrowth >= 0 ? '↑' : '↓'} {Math.abs(salesGrowth)}% {t.vsLastMonth}
            </span>
          </div>
        </div>
        <div className="metric-card">
          <div className="metric-label">{t.newPurchases}</div>
          <div className="metric-value">{thisMonthPurchases}</div>
          <div className="metric-helper">{t.thisMonth}</div>
        </div>
      </div>

      <div className="chart-card">
        <div className="chart-card__header">
          <div>
            <h2>{t.salesPurchasesTrend}</h2>
            <p>{t.monthlyPerformanceOverview}</p>
          </div>
          <span className="chart-card__badge">{t.live}</span>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlySalesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#64748b" />
            <YAxis yAxisId="left" stroke="#64748b" />
            <YAxis yAxisId="right" orientation="right" stroke="#64748b" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#ffffff', 
                border: '1px solid #e2e8f0',
                borderRadius: '12px'
              }} 
            />
            <Legend />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="sales" 
              stroke="#00a6c0" 
              strokeWidth={3}
              name="فروش ($)"
              dot={{ fill: '#00a6c0', r: 5 }}
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="newPurchases" 
              stroke="#7c3aed" 
              strokeWidth={3}
              name="خریدهای جدید"
              dot={{ fill: '#7c3aed', r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="quick-actions">
        <h2>{t.quickActions}</h2>
        <div className="quick-actions__grid">
          <button className="quick-action-button">
            <span className="quick-action-button__title">📊 {t.reports}</span>
            <span className="quick-action-button__subtitle">{t.generateViewReports}</span>
          </button>
          <button className="quick-action-button">
            <span className="quick-action-button__title">🔧 {t.tools}</span>
            <span className="quick-action-button__subtitle">{t.accessAutomationTools}</span>
          </button>
          <button className="quick-action-button">
            <span className="quick-action-button__title">⚙️ {t.settings}</span>
            <span className="quick-action-button__subtitle">{t.configurePreferences}</span>
          </button>
          <button className="quick-action-button">
            <span className="quick-action-button__title">📈 {t.analytics}</span>
            <span className="quick-action-button__subtitle">{t.viewAdvancedAnalytics}</span>
          </button>
        </div>
      </div>

      <div className="insights-card">
        <h2>{t.keyInsights}</h2>
        <ul>
          <li>{t.salesIncreased} {salesGrowth}% {t.increased}</li>
          <li>{t.youHave} {thisMonthPurchases} {t.newPurchasesThisMonth}</li>
          <li>{t.totalSalesThisMonth}: ${thisMonthSales.toLocaleString()}</li>
          <li>{t.averageMonthlySales}: ${(totalSales / monthlySalesData.length).toLocaleString()}</li>
        </ul>
      </div>
    </div>
  )
}

