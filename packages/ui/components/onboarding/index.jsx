import { Box, IconButton, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useOnboarding } from '@petroleum/store';
import { Button, Input, Label, MobileInput } from '@petroleum/ui/atoms';
import { localStorageKeys } from '@petroleum/utils/constants';
import { parseJwt } from '@petroleum/utils/helperFunctions';
import React, { useEffect, useState } from 'react';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { CreateAccountIcon } from '../../atoms';
import { onboarding_style } from './style';
import toast from 'react-hot-toast';

export function OnboardingComponent() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const {
    user,
    signUp,
    setData,
    handleChange,
    setPasswordValidate,
    verifyOnboardUrl,
    loading,
  } = useOnboarding();
  const { countryCode, mobileNumber, password, confirmPassword, error } = user;

  const [showpassword, setPassword] = useState();

  const handleClickShowPassword = () => {
    setPassword(!showpassword);
  };

  const [showConfirmPassword, setConfirmPassword] = useState();

  const handleClickshowConfirmPassword = () => {
    setConfirmPassword(!showConfirmPassword);
  };

  const handleChangeFnc = (key, value) => {
    handleChange(key, value);
  };

  const onSignUp = async () => {
    if (setPasswordValidate()) {
      // calling the signup api
      const resCode = await signUp();
      if (resCode === 200) {
        navigate(petroleumRoutes?.otp);
      } else if (resCode === 401) {
        navigate(petroleumRoutes?.login);
      }
    }
  };

  const checkOnboardURL = async () => {
    const tokenData = parseJwt(searchParams.get('token'));
    const res = await verifyOnboardUrl(tokenData?.userProfileId);
    if (res?.status?.code === 200 && res?.data?.isExpired === true) {
      toast.success(`You’ve already signed up for Petro...`);
      localStorage.clear();
      navigate(petroleumRoutes?.login);
    } else {
      setData({
        countryCode: tokenData?.countryCode ?? '',
        mobileNumber: tokenData?.mobileNumber ?? '',
        password: '',
        confirmPassword: '',
        error: {
          countryCode: '',
          mobileNumber: '',
          password: '',
          confirmPassword: '',
        },
      });
    }
  };

  useEffect(() => {
    if (searchParams.get('token')?.length > 0) {
      localStorage.setItem(
        localStorageKeys.authToken,
        searchParams.get('token'),
      );
      checkOnboardURL();
    }
  }, []);

  return (
    <Box>
      <Box sx={onboarding_style.imgContSx}>
        <CreateAccountIcon rootStyle={onboarding_style.imgSx} />
      </Box>
      <Box sx={onboarding_style.paperSx}>
        <Typography variant="h5" sx={onboarding_style.titleSx}>
          {'Join Petro!'}
        </Typography>
        {/* An OTP has been sent to your registered email address to verify your
        mobile number. Please check your email and enter the OTP to complete the
        verification. */}
        <Box sx={onboarding_style.inputGroupSx}>
          <Label htmlFor="mobileNumber" isRequired>
            Phone number
          </Label>
          <MobileInput
            value={{
              mobile_code: countryCode ?? '+91',
              mobile: mobileNumber ?? '',
            }}
            id="mobileNumber"
            isError={error?.mobileNumber !== ''}
            helperText={error?.mobileNumber}
            onChange={(value) => handleChangeFnc('mobileNumber', value)}
            isReadonlyCC
            disabled
          />
        </Box>
        <Box sx={onboarding_style.inputGroupSx}>
          <Label htmlFor="password" isRequired>
            Create password
          </Label>
          <Input
            id="password"
            type={showpassword ? 'text' : 'password'}
            onChange={(e) => handleChangeFnc('password', e.target.value)}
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
                    htmlColor="#848484"
                    sx={onboarding_style.eyeSx}
                  />
                ) : (
                  <MdVisibility
                    htmlColor="#848484"
                    sx={onboarding_style.eyeSx}
                  />
                )}
              </IconButton>
            }
          />
        </Box>
        <Box sx={onboarding_style.inputGroupSx}>
          <Label htmlFor="confirmPassword" isRequired>
            Confirm password
          </Label>
          <Input
            id="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            onChange={(e) => handleChangeFnc('confirmPassword', e.target.value)}
            isError={error?.confirmPassword !== ''}
            errorMessage={error?.confirmPassword}
            value={confirmPassword}
            endAdornment={
              <IconButton
                aria-label="toggle password visibility"
                onClick={() => handleClickshowConfirmPassword()}
                edge="end"
              >
                {showConfirmPassword ? (
                  <MdVisibilityOff
                    htmlColor="#848484"
                    sx={onboarding_style.eyeSx}
                  />
                ) : (
                  <MdVisibility
                    htmlColor="#848484"
                    sx={onboarding_style.eyeSx}
                  />
                )}
              </IconButton>
            }
          />
        </Box>
        <Box sx={{ mt: 3, display: 'grid', gap: 3 }}>
          <Button
            fullWidth
            onClick={() => onSignUp()}
            loading={loading}
            buttonStyle={onboarding_style.buttonsStyle}
          >
            Sign Up
          </Button>
        </Box>
        <Box>
          <Typography sx={onboarding_style.lastText}>
            Already joined with us?
            <Link to={petroleumRoutes.login} style={{ textDecoration: 'none' }}>
              <Typography variant="body1" sx={onboarding_style.signSx}>
                Sign in
              </Typography>
            </Link>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
