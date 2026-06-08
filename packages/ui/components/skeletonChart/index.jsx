import { Box, Skeleton } from '@mui/material';
import PropTypes from 'prop-types';
import { skeletonCard_style } from '../skeletonCard/style';

function SkeletonChart(props) {
  const { height = '', color } = props;

  return (
    <Box
      sx={{
        width: 400, // Adjust to match your chart width
        height: height ?? 300, // Adjust to match your chart height
        display: 'flex',
        flexDirection: 'column',
        // border: '1px solid #e0e0e0',
        borderRadius: 2,
        padding: 2,
        // backgroundColor: '#fff',
      }}
    >
      {/* Tabs and Filter */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Skeleton
            sx={{
              ...skeletonCard_style.skeletonRoot,
              ...(color && { background: color }),
            }}
            variant="rectangular"
            width={100}
            height={30}
          />
          <Skeleton
            sx={{
              ...skeletonCard_style.skeletonRoot,
              ...(color && { background: color }),
            }}
            variant="rectangular"
            width={120}
            height={30}
          />
        </Box>
        <Skeleton
          sx={{
            ...skeletonCard_style.skeletonRoot,
            ...(color && { background: color }),
          }}
          variant="circular"
          width={30}
          height={30}
        />
      </Box>

      {/* Chart Grid */}
      <Box
        sx={{
          position: 'relative',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {/* Simulated Y-axis grid lines */}
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton
            key={i}
            variant="rectangular"
            width="90%"
            height={2}
            sx={{
              ...skeletonCard_style.skeletonRoot,
              ...(color && { background: color }),
              ...{ opacity: 0.2, alignSelf: 'center' },
            }}
          />
        ))}

        {/* Simulated line chart */}
        <Box
          sx={{
            position: 'absolute',
            width: '90%',
            height: '100%',
            top: 0,
            left: '5%',
          }}
        >
          <Skeleton
            variant="rectangular"
            width="100%"
            height="100%"
            sx={{
              ...skeletonCard_style.skeletonRoot,
              ...(color && { background: color }),
              ...{
                clipPath:
                  'polygon(0% 90%, 10% 80%, 30% 20%, 50% 70%, 70% 50%, 90% 60%, 100% 90%)',
              },
            }}
          />
        </Box>

        {/* Simulated data points */}
        <Box
          sx={{
            position: 'absolute',
            width: '90%',
            height: '100%',
            top: 0,
            left: '5%',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          {/* {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton
              key={i}
              variant="circular"
              width={10}
              height={10}
              sx={{
                ...skeletonCard_style.skeletonRoot,
                ...(color && { background: color }),
                ...{ marginTop: `${Math.random() * 60 + 10}%` },
              }}
            />
          ))} */}
        </Box>
      </Box>
    </Box>
  );
}

SkeletonChart.propTypes = {
  color: PropTypes.string,
  isChart: PropTypes.bool,
};
export { SkeletonChart };
