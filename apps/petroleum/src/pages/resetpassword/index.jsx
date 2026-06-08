import { Box } from '@mui/material';
import { ResetPasswordIcon } from '@petroleum/ui/atoms';
import { ResetPasswordComponent } from '@petroleum/ui/components';
import React from 'react';
import { resetPassword_style } from './style';

export default function ResetPassword(props) {
  const { className = '', ...rest } = props;

  return (
    <Box sx={resetPassword_style.rootSx} className={`${className}`} {...rest}>
      <Box sx={resetPassword_style.imgContSx}>
        <ResetPasswordIcon rootStyle={resetPassword_style.imgSx} />
      </Box>
      <ResetPasswordComponent />
    </Box>
  );
}
