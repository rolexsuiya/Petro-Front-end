import { Box, Grid, IconButton, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useOnboarding } from '@petroleum/store/onboarding';
import {
  Button,
  Input,
  Label,
  MobileInput,
  PetroLogo,
} from '@petroleum/ui/atoms';
import { useKeyPress } from 'ahooks';
import PropTypes from 'prop-types';
import React, { useEffect, useState } from 'react';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { Link, useNavigate } from 'react-router-dom';
import { signIn_style } from './style';

function LoginComponent(props) {
  const { version = '' } = props;
  const navigate = useNavigate();

  const { user, handleChange, isIamValideToSignIn, signIn, loading } =
    useOnboarding();
  const { countryCode, mobileNumber, password, error } = user;

  const [showpassword, setPassword] = useState();

  const handleChangeFnc = (key, val) => {
    handleChange(key, val);
  };

  const handleClickShowPassword = () => {
    setPassword(!showpassword);
  };

  const onSignIn = async () => {
    if (isIamValideToSignIn()) {
      // calling the signin api
      const resCode = await signIn();
      if (resCode === 200) {
        navigate(petroleumRoutes?.home);
      }
    }
  };

  useKeyPress(['Enter'], (event) => {
    event.preventDefault();
    onSignIn();
  });

  useEffect(() => {
    handleChange('error', {
      password: '',
      confirmPassword: '',
      mobileNumber: '',
    });
  }, []);

  return (
    <Box sx={signIn_style.paperSx}>
      <Box
        sx={{
          alignItems: 'center',
          display: 'flex',
          justifyContent: 'center',
          mt: 2.5,
          mb: 2.5,
        }}
      >
        <PetroLogo
          rootStyle={{
            width: '120px',
            height: '35px',
          }}
        />
      </Box>
      <Grid container spacing={2}>
        <Grid item xs={12} sx={signIn_style.sty}>
          <Label htmlFor="mobileNumber" isRequired>
            Phone Number
          </Label>
          <MobileInput
            id="mobileNumber"
            value={{
              mobile_code: countryCode ?? '+91',
              mobile: mobileNumber ?? '',
            }}
            isError={error?.mobileNumber !== ''}
            helperText={error?.mobileNumber}
            onChange={(value) => handleChangeFnc('mobileNumber', value)}
          />
        </Grid>
        <Grid item xs={12} sx={signIn_style.sty}>
          <Label htmlFor="password" isRequired>
            Password
          </Label>
          <Input
            id="password"
            type={showpassword ? 'text' : 'password'}
            onChange={(e) => handleChangeFnc('password', e?.target?.value)}
            isError={error?.password !== ''}
            errorMessage={error?.password}
            value={password}
            endAdornment={
              <IconButton
                aria-label="toggle password visibility"
                onClick={() => handleClickShowPassword()}
                edge="end"
              >
                {showpassword ? (
                  <MdVisibilityOff
                    htmlColor="grey.B100"
                    sx={signIn_style.eyeSx}
                  />
                ) : (
                  <MdVisibility htmlColor="grey.B100" sx={signIn_style.eyeSx} />
                )}
              </IconButton>
            }
          />
        </Grid>
      </Grid>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mt: 2,
          alignItems: 'end',
          display: 'flex',
          justifyContent: 'end',
        }}
      >
        <Link
          to={petroleumRoutes.forgotPassword}
          style={{ width: 'max-content' }}
        >
          <Typography sx={signIn_style.forgotpasswordSx} variant="subtitle2">
            Forgot password?
          </Typography>
        </Link>
      </Box>

      <Box sx={{ mt: 2, mb: 2 }}>
        <Button
          id="signIn"
          fullWidth
          onClick={() => onSignIn()}
          loading={loading}
          buttonStyle={signIn_style.buttonsStyle}
        >
          Sign in
        </Button>

        <Typography
          sx={{
            fontSize: '10px',
            color: 'text.hint',
            margin: 'auto',
            mt: 1,
            textAlign: 'center',
          }}
        >
          {`Version: ${version}`}
        </Typography>
      </Box>
    </Box>
  );
}
export { LoginComponent };

LoginComponent.propTypes = {
  className: PropTypes.string,
};
