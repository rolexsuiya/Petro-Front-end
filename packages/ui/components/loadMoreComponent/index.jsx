import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
// import { Button } from '../../atoms';
import { loadMoreComponent_style } from './style';

function LoadMoreComponent(props) {
  const {
    onShowMoreClick = () => {},
    loading = false,
    label = 'Show more...',
  } = props;

  return (
    <Box display="flex" justifyContent="center" sx={{ pb: 1.5 }}>
      <Box
        sx={{
          // background: '#fff',
          background: 'radial-gradient(circle, #D6E8FF, #EBF6FF)',
          borderRadius: '8px',
          padding: '4px 10px',
          mr: 1,
          cursor: 'pointer',
        }}
        onClick={() => onShowMoreClick()}
      >
        <Typography sx={loadMoreComponent_style.insightsTextSxx}>
          {label}
        </Typography>
      </Box>
    </Box>
  );
}

export { LoadMoreComponent };

LoadMoreComponent.propTypes = {
  onShowMoreClick: PropTypes.func,
  loading: PropTypes.object,
  label: PropTypes.string,
};
