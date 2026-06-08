import { SxProps } from '@mui/joy/styles/types';

interface tooltipStyleProps {
  [key: string]: SxProps;
}

export const tooltipStyle: tooltipStyleProps = {
  rootSx: {
    '&.MuiTooltip-root': {
      backgroundColor: 'neutral.800',
      fontSize: '10px',
      p: '8px',
    },
    '& .MuiTooltip-arrow': {
      'margin': ' 0px 0px',
      '&:before': {
        borderColor: 'neutral.800',
      },
    },
  },
};
