// 1. Imports - Refer coding_standard docs for the import order
import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
// eslint-disable-next-line import/extensions
import { sampleStructure_style } from './style';

// 2. Atom
function AtomName(props) {
  // 2.1 Destructures, states & Definitions
  const { className = '', rootStyle = {}, ...rest } = props;

  // 2.2 Functions

  // 2.3 Effects

  return (
    <Box
      sx={{ ...sampleStructure_style.rootSx, ...rootStyle }}
      className={`${className}`}
      {...rest}
    >
      <Typography vOariant="body1" color="initial">
        Hello
      </Typography>
    </Box>
  );
}

// 3. Export
export { AtomName };

AtomName.propTypes = {
  className: PropTypes.string,
  rootStyle: PropTypes.object,
};
