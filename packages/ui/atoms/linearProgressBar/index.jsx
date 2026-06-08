import { Box, Grid, Typography } from '@mui/material';
import LinearProgress, {
  linearProgressClasses,
} from '@mui/material/LinearProgress';
import { styled } from '@mui/material/styles';
import { fixTwoDigitAfterDecimal } from '@petroleum/utils';
import PropTypes from 'prop-types';
import { linearProgressBar_style } from './style';

const BorderLinearProgress = styled(LinearProgress)(() => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: '#F7F7F7', // #eeeeee
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: 'primary.main',
  },
}));

function LinearProgressBar(props) {
  const {
    value,
    labelName = '',
    availableValue = '',
    maximumValue = '',
    valueBuffer,
    linearStyle = {},
    fuelStatsProgress = true,
    showPercentageLabel = true,
    showActivityLabel = true,
    showAvailable = false,
    showMaximum = false,
    labelNameStyle = {},
    rootStyle = {},
    className = '',
    ...rest
  } = props;

  return (
    <Box
      sx={{ ...linearProgressBar_style.rootSx, ...rootStyle }}
      className={`${className}`}
      {...rest}
    >
      <Grid container display="flex" justifyContent="space-between">
        <Grid item xs={6} sm={6} md={6}>
          {showActivityLabel && (
            <Typography
              sx={{ fontSize: '12px', fontWeight: 500, ...labelNameStyle }}
            >
              {labelName}
            </Typography>
          )}
        </Grid>
        <Grid item xs={6} display="flex" justifyContent="flex-end">
          {showPercentageLabel && (
            <Typography fontSize={10} fontWeight={500}>
              {`${value}%`}
            </Typography>
          )}
        </Grid>
        <Grid item mt={1} xs={12}>
          {fuelStatsProgress && (
            <BorderLinearProgress variant="determinate" value={value} />
          )}
          {!fuelStatsProgress && (
            <LinearProgress
              valueBuffer={valueBuffer}
              sx={{ ...linearProgressBar_style.linearSx, ...linearStyle }}
              variant="determinate"
              value={value}
            />
          )}
        </Grid>
        {showAvailable && (
          <Grid item xs={6} sm={6} md={6} pt={1}>
            <Typography fontSize={8}>
              {`Available : ${fixTwoDigitAfterDecimal(availableValue)} Ltr`}
            </Typography>
          </Grid>
        )}
        {showMaximum && (
          <Grid item xs={6} display="flex" justifyContent="flex-end" pt={1}>
            <Typography fontSize={8}>
              {`Maximum Capacity : ${maximumValue} Ltr`}
            </Typography>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}
export { LinearProgressBar };
LinearProgressBar.propTypes = {
  valueBuffer: PropTypes.any,
  value: PropTypes.number,
  labelNameStyle: PropTypes.object,
  linearStyle: PropTypes.object,
  rootStyle: PropTypes.object,
  className: PropTypes.string,
  fuelStatsProgress: PropTypes.bool,
  labelName: PropTypes.string,
  showPercentageLabel: PropTypes.bool,
  showActivityLabel: PropTypes.bool,
  showAvailable: PropTypes.bool,
  showMaximum: PropTypes.bool,
};
