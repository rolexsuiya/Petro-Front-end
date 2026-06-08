// src/ScatterChart.js
import { Box } from '@mui/material';
// src/BarChart.js
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Title,
  Tooltip,
} from 'chart.js';
import React from 'react';
import { Bar } from 'react-chartjs-2';

// Register the necessary components for the Bar chart
ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
);

const BarChart = (props) => {
  const {
    labels = [],
    dataValue = [],
    xAxis = '',
    yAxis = '',
    yAxisText = '',
    tooltipPreviousText = '',
    tooltipAfterText = '',
  } = props;

  const data = {
    labels: labels,
    datasets: [
      {
        label: yAxisText,
        data: dataValue ?? [],
        borderColor: '#F8AE77',
        borderWidth: 1,
        // backgroundColor: '#F8AE77',
        backgroundColor: '#F79E5D',
        borderRadius: 4, // Rounded corners
      },
    ],
  };

  // Options for the Bar chart
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat().format(context.parsed.y);
            }
            return tooltipPreviousText ? ` ${tooltipPreviousText} ${label}` : tooltipAfterText ? ` ${label} ${tooltipAfterText}` : ` ${label}`;
          },
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: xAxis,
          font: {
            size: 10, // Font size for the label
            weight: 'bold',
          },
          color: '#5C6266', // Label color
        },
      },
      y: {
        title: {
          display: true,
          text: yAxis,
          font: {
            size: 10, // Font size for the label
            weight: 'bold',
          },
          color: '#5C6266', // Label color
        },
        beginAtZero: true,
      },
    },
  };

  return (
    <Box
      sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <Box
      // sx={{ height: '300px', width: '300px' }}
      >
        <Bar data={data} options={options} />
      </Box>
    </Box>
  );
};

export { BarChart };
