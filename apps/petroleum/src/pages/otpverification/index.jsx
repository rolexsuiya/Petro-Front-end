import { Box } from '@mui/material';
import { TwofactorAuthenticationImageIcon } from '@petroleum/ui/atoms';
import { OtpVerificationComponent } from '@petroleum/ui/components';
import { otpVerification_style } from './style';

export default function OtpVerification(props) {
  const { className = '', ...rest } = props;

  return (
    <>
      <Box
        sx={otpVerification_style.rootSx}
        className={`class ${className}`}
        {...rest}
      >
        <Box sx={otpVerification_style.imgContSx}>
          <TwofactorAuthenticationImageIcon
            rootStyle={otpVerification_style.exerciseImageSx}
          />
        </Box>
      </Box>
      <OtpVerificationComponent />
    </>
  );
}
