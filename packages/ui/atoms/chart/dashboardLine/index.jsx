// src/Dashboard.js
import {
  CategoryScale, Chart as ChartJS, Legend, LinearScale, LineElement, PointElement, Title,
  Tooltip
} from 'chart.js';
import React from 'react';
import { Line } from 'react-chartjs-2';

// Register the necessary Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

function DashboardLine() {
  // Data for Sales chart
  const salesData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], // Sample days
    datasets: [
      {
        label: 'Sales',
        data: [12000, 15000, 18000, 22000, 17000, 20000, 65000], // Sample sales data
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  // Data for Expenses chart
  const expensesData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], // Sample days
    datasets: [
      {
        label: 'Expenses',
        data: [2000, 3000, 2500, 4000, 3000, 3500, 5000], // Sample expense data
        borderColor: 'rgba(255, 99, 132, 1)',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false, // Hide legend
      },
    },
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-around',
        padding: '20px',
      }}
    >
      <div style={{ width: '45%' }}>
        <h3>Today's Sales</h3>
        <h2>₹ 65,000</h2>
        <Line data={salesData} options={options} />
      </div>

      <div style={{ width: '45%' }}>
        <h3>Today's Expenses</h3>
        <h2>₹ 5,000</h2>
        <Line data={expensesData} options={options} />
      </div>
    </div>
  );
}

export { DashboardLine };

