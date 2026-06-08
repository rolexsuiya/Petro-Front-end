// src/DashboardCards.js
import React from 'react';
import { dashboardCard_style } from './style';

function DashboardCards() {
  return (
    <div style={dashboardCard_style.dashboard}>
      <div style={dashboardCard_style.card}>
        <div style={dashboardCard_style.cardContent}>
          <div style={dashboardCard_style.cardTitle}>Total Machines</div>
          <div style={dashboardCard_style.cardValue}>10</div>
        </div>
        <div style={dashboardCard_style.cardIcon}>
          {/* Use a placeholder or an icon here */}
          <img src="https://via.placeholder.com/40" alt="Machines" />
        </div>
      </div>

      <div style={dashboardCard_style.card}>
        <div style={dashboardCard_style.cardContent}>
          <div style={dashboardCard_style.cardTitle}>Total Employees</div>
          <div style={dashboardCard_style.cardValue}>45</div>
        </div>
        <div style={dashboardCard_style.cardIcon}>
          {/* Use a placeholder or an icon here */}
          <img src="https://via.placeholder.com/40" alt="Employees" />
        </div>
      </div>

      <div style={dashboardCard_style.card}>
        <div style={dashboardCard_style.cardContent}>
          <div style={dashboardCard_style.cardTitle}>Sales</div>
          <div style={dashboardCard_style.cardValue}>
            ₹ 5,00,000{' '}
            <span style={dashboardCard_style.cardChangePositive}>+2.5% ↑</span>
          </div>
          <div style={dashboardCard_style.cardSubtext}>
            Compared to (₹ 4,50,000 last year)
          </div>
        </div>
      </div>

      <div style={dashboardCard_style.card}>
        <div style={dashboardCard_style.cardContent}>
          <div style={dashboardCard_style.cardTitle}>Expenses</div>
          <div style={dashboardCard_style.cardValue}>
            ₹ 50,000{' '}
            <span style={dashboardCard_style.cardChangeNegative}>-0.5% ↓</span>
          </div>
          <div style={dashboardCard_style.cardSubtext}>
            Compared to (₹ 80,000 last year)
          </div>
        </div>
      </div>
    </div>
  );
}

export { DashboardCards };

