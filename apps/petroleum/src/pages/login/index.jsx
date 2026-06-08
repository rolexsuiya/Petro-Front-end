/* eslint-disable camelcase */
import { Box } from '@mui/material';
import { LoginImageIcon } from '@petroleum/ui/atoms/illustration';
import { LoginComponent } from '@petroleum/ui/components';
import PropTypes from 'prop-types';
import React from 'react';
import { version } from '../../../package.json';
import { login_Style } from './style';

export default function Login(props) {
  const { className = '', ...rest } = props;

  return (
    <Box sx={login_Style.rootSx} className={`${className}`} {...rest}>
      <Box sx={login_Style.imgContSx}>
        <LoginImageIcon rootStyle={login_Style.imgSx} />
      </Box>
      <LoginComponent version={version} />
    </Box>
  );
}
Login.propTypes = {
  className: PropTypes.string,
};
