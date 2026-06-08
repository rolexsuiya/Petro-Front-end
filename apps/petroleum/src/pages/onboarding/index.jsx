import { Box } from '@mui/material';
import { OnboardingComponent } from '@petroleum/ui/components';
import { onboarding_style } from './style';

export default function Onboarding(props) {
  const { className = '', ...rest } = props;

  return (
    <Box sx={onboarding_style.rootSx} className={`${className}`} {...rest}>
      <OnboardingComponent />
    </Box>
  );
}
