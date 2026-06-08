// src/PieChart.js
import { Box } from '@mui/material';
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js';
import React from 'react';
import { Pie } from 'react-chartjs-2';

// Register the required components
ChartJS.register(ArcElement, Tooltip, Legend);

function PieCharts(props) {
  const { labels = [], dataValue = [], backgroundColor = [] } = props;

  // // Sample data for the Pie chart
  // const data = {
  //   labels: ['Red', 'Blue', 'Yellow'],
  //   datasets: [
  //     {
  //       label: 'My First Dataset',
  //       data: [30, 60, 10],
  //       backgroundColor: [
  //         'rgb(255, 99, 132)',
  //         'rgb(54, 162, 235)',
  //         'rgb(255, 205, 86)',
  //       ],
  //       hoverOffset: 4,
  //     },
  //   ],
  // };
  const data = {
    labels: labels ?? [],
    datasets: [
      {
        label: 'My First Dataset',
        data: dataValue ?? [],
        backgroundColor: backgroundColor ?? [],
        hoverOffset: 4,
      },
    ],
  };

  // Options for the Pie chart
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
  };

  return (
    <Box
      sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <Box sx={{ height: '300px', width: '300px' }}>
        <Pie data={data} options={options} />
      </Box>
    </Box>
  );
}

export { PieCharts };
