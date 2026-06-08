import { Box, Grid, Stack, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { InfoCircleFilledIcon, InfoIcon } from '../icons/iconSet4';
import { infoBanner_style } from './style';

export function InfoBanner(props) {
  const {
    showIcon = true,
    message = '',
    buttonFnc,
    buttonName = '',
    showButton = false,
  } = props;

  return (
    <Box sx={infoBanner_style.CautionContainerSx}>
      <Grid container sx={{ alignItems: 'center' }}>
        <Grid
          item
          xs={showButton ? 10 : 12}
          spacing={2}
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            flexDirection: 'row',
          }}
        >
          <Stack
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
            }}
          >
            {showIcon && (
              // <CautionIcon sx={{ mr: 1 }} />
              // <InfoIcon sx={{ mr: 1 }} />
              <InfoCircleFilledIcon sx={{ mr: 1 }} />
            )}
            <Typography sx={infoBanner_style.CautionFontSx}>
              {message}
            </Typography>
          </Stack>
        </Grid>
        {showButton && (
          <Grid item xs={2}>
            <Box
              sx={{
                background: '#fff',
                borderRadius: '8px',
                padding: '4px 10px',
                mr: 1,
                cursor: 'pointer',
              }}
              onClick={() => buttonFnc()}
            >
              <Typography sx={infoBanner_style.insightsTextSxx}>
                {buttonName}
              </Typography>
            </Box>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}

InfoBanner.propTypes = {
  message: PropTypes.string,
};
