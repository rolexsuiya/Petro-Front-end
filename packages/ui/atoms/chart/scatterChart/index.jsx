// src/ScatterChart.js
import { Box } from '@mui/material';
import {
  Chart as ChartJS,
  Legend,
  LinearScale,
  PointElement,
  ScatterController,
  Tooltip
} from 'chart.js';
import React from 'react';
import { Scatter } from 'react-chartjs-2';

// Register the necessary components for the Scatter chart
ChartJS.register(ScatterController, LinearScale, PointElement, Tooltip, Legend);

function ScatterChart() {
  // Sample data for the Scatter chart
  const data = {
    datasets: [
      {
        label: 'Scatter Dataset',
        data: [
          {
            x: -10,
            y: 0,
          },
          {
            x: 0,
            y: 10,
          },
          {
            x: 10,
            y: 5,
          },
          {
            x: 0.5,
            y: 5.5,
          },
        ],
        backgroundColor: 'rgb(255, 99, 132)',
      },
    ],
  };

  // Options for the Scatter chart
  const options = {
    responsive: true,
    scales: {
      x: {
        title: {
          display: true,
          text: 'X Axis',
        },
      },
      y: {
        title: {
          display: true,
          text: 'Y Axis',
        },
        beginAtZero: true,
      },
    },
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `(${context.parsed.x}, ${context.parsed.y})`;
          },
        },
      },
    },
  };

  return (
    <div>
      <h2>Scatter Chart Example</h2>

      <Box
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Box sx={{ height: '300px', width: '300px' }}>
          <Scatter data={data} options={options} />
        </Box>
      </Box>
    </div>
  );
}

export { ScatterChart };

