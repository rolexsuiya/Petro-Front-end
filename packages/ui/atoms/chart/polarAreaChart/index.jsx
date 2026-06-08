// src/PolarAreaChart.js
import { Box } from '@mui/material';
import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  // PolarAreaElement,
  RadialLinearScale,
  Tooltip
} from 'chart.js';
import React from 'react';
import { PolarArea } from 'react-chartjs-2';

// Register the required components for Chart.js
ChartJS.register(
  // PolarAreaElement,
  Tooltip,
  Legend,
  CategoryScale,
  RadialLinearScale,
);

function PolarAreaChart() {
  // Sample data for the Polar Area chart
  const data = {
    labels: ['Red', 'Green', 'Yellow', 'Grey', 'Blue'],
    datasets: [
      {
        label: 'My First Dataset',
        data: [11, 16, 7, 3, 14],
        backgroundColor: [
          'rgb(255, 99, 132)',
          'rgb(75, 192, 192)',
          'rgb(255, 205, 86)',
          'rgb(201, 203, 207)',
          'rgb(54, 162, 235)',
        ],
      },
    ],
  };

  // Options for the Polar Area chart
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            let label = context.label || '';
            if (label) {
              label += ': ';
            }
            if (context.raw !== null) {
              label += new Intl.NumberFormat().format(context.raw);
            }
            return label;
          },
        },
      },
    },
    scales: {
      r: {
        angleLines: {
          display: false,
        },
        suggestedMin: 0,
        suggestedMax: 20,
      },
    },
  };

  return (
    <div>
      <h2>Polar Area Chart Example</h2>

      <Box
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Box sx={{ height: '300px', width: '300px' }}>
          <PolarArea data={data} options={options} />
        </Box>
      </Box>
    </div>
  );
}

export { PolarAreaChart };

