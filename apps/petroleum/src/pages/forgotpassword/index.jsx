import { Box } from '@mui/material';
import { ForgotPasswordIcon } from '@petroleum/ui/atoms/icons/iconSet3';
import { ForgotPasswordComponent } from '@petroleum/ui/components';
import React from 'react';

import { forgotPassword_style } from './style';

export default function ForgotPassword(props) {
  const { className = '', ...rest } = props;

  return (
    <Box
      sx={{
        ...forgotPassword_style.rootSx,
      }}
      className={`${className}`}
      {...rest}
    >
      <Box sx={forgotPassword_style.imgContSx}>
        <ForgotPasswordIcon rootStyle={forgotPassword_style.imgSx} />
      </Box>
      <Box>
        <ForgotPasswordComponent />
      </Box>
    </Box>
  );
}
