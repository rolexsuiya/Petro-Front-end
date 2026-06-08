/* eslint-disable no-lonely-if */

import { Box } from '@mui/material';

import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { Outlet } from 'react-router-dom';
import { rootLayout_style } from './style';

function RootLayout(props) {
  const {
    className = '',
    children,
    backgroundStyle,
    rootStyle,
    ...rest
  } = props;

  useEffect(() => {}, []);

  return (
    <Box
      sx={{ ...rootLayout_style.backgroundSx, ...backgroundStyle }}
      className={`${className}`}
      {...rest}
    >
      <Box>
        <Toaster />
        <Box sx={{ ...rootLayout_style.rootSx, ...rootStyle }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

export { RootLayout };

RootLayout.propTypes = {
  className: PropTypes.string,
  rootStyle: PropTypes.object,
  children: PropTypes.element,
  backgroundStyle: PropTypes.object,
};
