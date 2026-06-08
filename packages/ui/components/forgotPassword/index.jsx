import { Box, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useOnboarding } from '@petroleum/store';
import { Button, Label, MobileInput } from '@petroleum/ui/atoms';
import { React, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { forgotPassword_style } from './style';

export function ForgotPasswordComponent() {
  const navigate = useNavigate();

  const { user, handleChange, toValidate, forgotPassword, loading } =
    useOnboarding();

  const { countryCode, mobileNumber, error } = user;

  const updateState = (key, value) => {
    handleChange(key, value);
  };

  const forgotPasswordFnc = async () => {
    if (toValidate()) {
      const resCode = await forgotPassword();
      if (resCode === 200) {
        navigate(petroleumRoutes?.otp);
      }
    }
  };

  useEffect(() => {
    handleChange('error', {
      password: '',
      confirmPassword: '',
      mobileNumber: '',
    });
  }, []);
  return (
    <Box>
      <Box sx={forgotPassword_style.paperSx}>
        <Box>
          <Typography variant="h6" sx={forgotPassword_style.titleSx}>
            Forgot Password
          </Typography>
          <Typography variant="body2" sx={forgotPassword_style.subTitleSx}>
            Enter your registered phone number to initiate a password reset.
          </Typography>
          <Box sx={{ display: 'grid', gap: 3, mt: 3 }}>
            <Box sx={forgotPassword_style.inputGroupSx}>
              <Label
                htmlFor="mobileInput"
                labelStyle={forgotPassword_style.labelStyle}
                isRequired
              >
                Phone Number
              </Label>
              <MobileInput
                id="mobileInput"
                isError={error?.mobileNumber !== ''}
                helperText={error?.mobileNumber}
                value={{
                  mobile_code: countryCode ?? '+91',
                  mobile: mobileNumber ?? '',
                }}
                onChange={(e) => updateState('mobileNumber', e)}
              />
            </Box>
            <Box>
              <Button
                fullWidth
                onClick={() => forgotPasswordFnc()}
                loading={loading}
                buttonStyle={forgotPassword_style.buttonStyle}
              >
                Get OTP
              </Button>
            </Box>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', placeItems: 'center', mx: 'auto', pb: 3 }}>
          <Typography variant="body2" sx={forgotPassword_style.subTitleSx}>
            Remembered the password?
          </Typography>
          <Link to={petroleumRoutes?.login}>
            <Typography variant="body1" sx={forgotPassword_style.loginWordSx}>
              Sign in
            </Typography>
          </Link>
        </Box>
      </Box>
    </Box>
  );
}
