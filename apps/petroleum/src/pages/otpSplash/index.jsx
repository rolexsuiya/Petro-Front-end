import OtpTickGif from '@assets/OtpTickGif.gif';
import { Box, Stack, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useOnboarding } from '@petroleum/store';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { OtpSplash_style } from './style';

export default function OtpSplash(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const { user } = useOnboarding();

  const navigationFunction = () => {
    if (user?.type === 'signIn') {
      navigate(petroleumRoutes.home);
    } else if (user?.type === 'forgotPassword') {
      navigate(petroleumRoutes.resetPassword);
    }
  };

  useEffect(() => {
    setTimeout(() => {
      navigationFunction();
    }, 2500);
  }, []);

  return (
    <Box sx={OtpSplash_style.rootSx} className={`${className}`} {...rest}>
      <Stack
        justifyContent="center"
        alignItems="center"
        sx={OtpSplash_style.containerSx}
      >
        <Box>
          <img
            src={OtpTickGif}
            alt="Verified tick gif"
            style={OtpSplash_style.tickGifSx}
          />
        </Box>
        <Typography sx={OtpSplash_style.descTypoSx}>
          {' '}
          OTP verified successfully!
        </Typography>
      </Stack>
    </Box>
  );
}
