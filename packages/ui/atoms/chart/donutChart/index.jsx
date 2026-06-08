// src/DoughnutChart.js
import { Box } from '@mui/system';
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js';
import React from 'react';
import { Doughnut } from 'react-chartjs-2';

// Register the required components
ChartJS.register(ArcElement, Tooltip, Legend);

function DoughnutChart(props) {
  const {
    labels = [],
    dataValue = [],
    backgroundColor = [],
    position = 'bottom',
  } = props;
  // Options for the Doughnut chart
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: position,
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            let label = '';

            if (context.raw !== null) {
              label += new Intl.NumberFormat().format(context.raw);
            }
            return label;
          },
        },
      },
    },
  };

  // Sample data for the Doughnut chart
  // const data = {
  //   labels: ['Red', 'Blue', 'Yellow'],
  //   datasets: [
  //     {
  //       label: 'My First Dataset',
  //       data: [300, 50, 100],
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
        label: '',
        data: dataValue ?? [],
        backgroundColor: backgroundColor ?? [],
        hoverOffset: 4,
      },
    ],
  };

  return (
    <Box
      sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <Box sx={{ height: '300px', width: '300px' }}>
        <Doughnut data={data} options={options} />
      </Box>
    </Box>
  );
}

export { DoughnutChart };
