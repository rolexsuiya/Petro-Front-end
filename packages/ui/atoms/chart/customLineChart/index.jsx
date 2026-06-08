import { Box } from '@mui/material';
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from 'chart.js';
import React from 'react';
import { Line } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
);

// const data = [
//   { date: '2024-02-08', value: 100 },
//   { date: '2024-02-09', value: 180 },
//   { date: '2024-02-10', value: 250 },
//   { date: '2024-02-11', value: 300 },
//   { date: '2024-02-12', value: 280 },
//   { date: '2024-02-13', value: 400 },
//   { date: '2024-02-14', value: 573.21 },
// ];

function CustomLineChart(props) {
  const {
    labels = [],
    dataValue = [],
    xAxis = '',
    yAxis = '',
    yAxisText = '',
  } = props;
  const chartData = {
    labels: labels ?? [],
    datasets: [
      {
        fill: true,
        label: yAxisText ?? '',
        data: dataValue ?? [],
        borderColor: '#2196f3',
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: '#2196f3',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#333',
        titleColor: '#fff',
        bodyColor: '#fff',
        padding: 12,
        displayColors: false,
        callbacks: {
          // title: (tooltipItems) => {
          //   const dataIndex = tooltipItems[0].dataIndex;
          //   return format(new Date(data[dataIndex].date), 'd MMM yyyy');
          // },
          // label: (context) => {
          //   return `€${context.raw.toFixed(2)}`;
          // },
          label: function (context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat().format(context.parsed.y);
            }
            return label;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#666',
        },
        border: {
          display: false,
        },
        title: {
          display: true, // Enable the title for the x-axis
          text: xAxis ?? '', // Text for the x-axis label
          font: {
            size: 10, // Font size for the label
            weight: 'bold',
          },
          color: '#5C6266', // Label color
        },
      },
      y: {
        grid: {
          color: '#f5f5f5',
        },
        ticks: {
          color: '#666',
          callback: (value) => `${value}`,
        },
        border: {
          display: false,
        },
        title: {
          display: true, // Enable the title for the x-axis
          text: yAxis ?? '', // Text for the x-axis label
          font: {
            size: 10, // Font size for the label
            weight: 'bold',
          },
          color: '#5C6266', // Label color
        },
      },
    },
  };

  return (
    <Box
      sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <Box sx={{ height: '300px', width: '300px' }}>
        <Line data={chartData} options={options} />
      </Box>
    </Box>
  );
}

export { CustomLineChart };
