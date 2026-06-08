import { Box, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useOnboarding } from '@petroleum/store';
import { Button, OTPInput } from '@petroleum/ui/atoms';
import { localStorageKeys, parseJwt } from '@petroleum/utils';
import { useKeyPress } from 'ahooks';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { otpVerification_style } from './style';

export function OtpVerificationComponent() {
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);
  const [buttonDisabled, setButtonDisabled] = useState(true);
  const [remainingTime, setRemainingTime] = useState(60);

  const { user, loading, reSendOTP, sendingOTP, verifyOtp } = useOnboarding();

  const { mobileNumber, countryCode, type } = user;

  const handleOTPVerify = async () => {
    if (otp?.length === 4) {
      const resCode = await verifyOtp(otp);
      if (resCode === 200) {
        if (type === 'signIn') {
          navigate(petroleumRoutes?.home);
        } else if (type === 'forgotPassword') {
          navigate(petroleumRoutes?.resetPassword);
        }
      }
    } else {
      toast.error('Enter a valid OTP to continue.');
    }
  };

  const reSendOTPFnc = async () => {
    const statusRes = await reSendOTP();
    if (statusRes?.code === 200) {
      toast.success(statusRes?.message ?? 'OTP Sent Successfully');
      setRemainingTime(60);
    } else {
      toast.error(
        statusRes?.message ?? 'Something went wrong please try again!',
      );
    }
  };

  useKeyPress(['Enter'], (event) => {
    event.preventDefault();
    handleOTPVerify();
  });

  const handleOtpchange = (value) => {
    setOtp(value);
  };

  const handleChange = () => {
    if (type === 'signIn') {
      navigate(petroleumRoutes.login);
    } else if (type === 'forgotPassword') {
      navigate(petroleumRoutes.forgotPassword);
    }
  };

  useEffect(() => {
    if (remainingTime === 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
      const timer = setTimeout(() => {
        setRemainingTime(remainingTime - 1);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [remainingTime]);

  useEffect(() => {
    if (!mobileNumber) {
      navigate(petroleumRoutes.login);
    }
  }, [user]);

  useEffect(() => {
    if (otp?.length === 4) {
      handleOTPVerify();
    }
  }, [otp]);

  // useEffect(() => {
  //   if (otpVerified) {
  //     useOnboarding.setState({ otpVerified: false });
  //     navigate(petroleumRoutes.otpSplash);
  //   }
  // }, [otpVerified]);

  return (
    <Box>
      <Box sx={otpVerification_style.rootPaperSx}>
        <Box sx={{ display: 'grid', gap: 1.5, mt: 1 }}>
          <Box>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: ' center',
              }}
            >
              <Typography sx={otpVerification_style.numberSx}>
                <span
                  style={{
                    textTransform: 'none',
                    fontWeight: 400,
                    marginRight: '8px',
                    color: 'text.label',
                  }}
                >
                  Code sent to
                </span>
                {/* {`${countryCode ?? '+91'} ${mobileNumber}`} */}
                {authTokenData?.emailId}
              </Typography>
              {type === 'forgotPassword' && (
                <Box
                  as="span"
                  sx={otpVerification_style.changeSx}
                  onClick={() => handleChange()}
                >
                  CHANGE
                </Box>
              )}
            </Box>
          </Box>
          <Box marginTop={2}>
            <OTPInput
              handleChange={handleOtpchange}
              value={otp}
              isError={otp.length > 3}
            />
          </Box>
          <Box marginTop={2}>
            <Button
              id="verify"
              loading={loading}
              buttonStyle={otpVerification_style.verifySx}
              onClick={() => handleOTPVerify()}
            >
              Verify
            </Button>
          </Box>
        </Box>
        <Box
          sx={{
            display: 'grid',
            placeItems: 'center',
            gap: 1,
            mb: 4,
            pt: 2,
          }}
        >
          <Typography sx={otpVerification_style.receiveSx}>
            Didn&#39;t receive the OTP?
          </Typography>
          <Button
            id={buttonDisabled ? 'timer' : 'Resend'}
            disabled={buttonDisabled}
            loading={sendingOTP}
            sx={otpVerification_style.resendSx}
            onClick={() => reSendOTPFnc()}
            size="small"
            variant="text"
          >
            {buttonDisabled ? `Wait ${remainingTime} seconds` : 'Resend'}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
