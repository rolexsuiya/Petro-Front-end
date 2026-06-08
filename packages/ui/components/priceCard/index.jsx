/* eslint-disable react/jsx-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { Box, Grid, IconButton, Typography } from '@mui/material';
import { numberToRupeeFormat, timeDiffCalc1 } from '@petroleum/utils';
import PropTypes from 'prop-types';
import { React } from 'react';
import { SummaryEditIcon } from '../../atoms';
import {
  AmountIcon,
  CompanyIcon,
  DividerShortIcon,
  FuelIcon,
  LocationIcon,
  WorksheetTimeIcon,
} from '../../atoms/icons/iconSet4';
import { TruncatedText } from '../truncateText';
import { price_card_style } from './style';

export function PriceCard(props) {
  const {
    companyName = '',
    showCompanyName = false,
    locationName = '',
    showLocationName = false,
    petrolPrice = 0,
    speedPetrolPrice = 0,
    dieselPrice = 0,
    lpgGasPrice = 0,
    cngGasPrice = 0,
    oilPrice = 0,
    value = {},
    setEditData = () => {},
    viewPriceLog = () => {},
    rootStyle = {},
    className = '',
    isUpdateAccess = false,
    ...rest
  } = props;

  return (
    <Box sx={price_card_style.rootSx} className={`${className}`} {...rest}>
      <Box sx={price_card_style.outlinedBox}>
        <Grid container>
          <Grid item xs={12} alignSelf="end">
            <Grid
              container
              display="flex"
              justifyContent="space-between"
              alignItems="end"
              ml={1}
              mt={1}
            >
              {showCompanyName && (
                <Grid
                  item
                  display="flex"
                  xs={showLocationName ? 6 : 12}
                  alignItems={'center'}
                >
                  <CompanyIcon width={16} height={16} />

                  <TruncatedText
                    text={companyName ?? ''}
                    maxLength={showLocationName ? 22 : 30}
                    trucktextStyle={{
                      pl: 0.5,
                      fontSize: '12px',
                      color: 'text.hint',
                      whiteSpace: 'nowrap',
                    }}
                  />
                </Grid>
              )}
              {showLocationName && (
                <Grid
                  item
                  display="flex"
                  xs={showCompanyName ? 6 : 12}
                  alignItems={'center'}
                >
                  <LocationIcon width={16} height={16} />

                  <TruncatedText
                    text={locationName ?? ''}
                    maxLength={showCompanyName ? 22 : 30}
                    trucktextStyle={{
                      pl: 0.5,
                      fontSize: '12px',
                      color: 'text.hint',
                      whiteSpace: 'nowrap',
                    }}
                  />
                </Grid>
              )}
            </Grid>
          </Grid>
        </Grid>

        <Grid container mb={1}>
          <Grid
            item
            xs={12}
            p={1}
            pr={0}
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Grid container>
              <Grid item xs={12} alignSelf="start">
                <Grid container alignItems="center">
                  {petrolPrice > 0 && (
                    <Grid
                      item
                      xs={6}
                      sx={{ display: 'flex', alignItems: 'center' }}
                    >
                      <AmountIcon width={16} height={16} />

                      <Typography pl={1} fontSize="11px" fontWeight="600">
                        {`Petrol: ${numberToRupeeFormat(petrolPrice)}`}
                      </Typography>
                    </Grid>
                  )}
                  {speedPetrolPrice > 0 && (
                    <Grid
                      item
                      xs={6}
                      sx={{ display: 'flex', alignItems: 'center' }}
                    >
                      <AmountIcon width={16} height={16} />

                      <Typography pl={1} fontSize="11px" fontWeight="600">
                        {`Speed Petrol: ${numberToRupeeFormat(speedPetrolPrice)}`}
                      </Typography>
                    </Grid>
                  )}
                  {dieselPrice > 0 && (
                    <Grid
                      item
                      xs={6}
                      sx={{ display: 'flex', alignItems: 'center' }}
                    >
                      <AmountIcon width={16} height={16} />

                      <Typography pl={1} fontSize="11px" fontWeight="600">
                        {`Diesel: ${numberToRupeeFormat(dieselPrice)}`}
                      </Typography>
                    </Grid>
                  )}
                  {lpgGasPrice > 0 && (
                    <Grid
                      item
                      xs={6}
                      sx={{ display: 'flex', alignItems: 'center' }}
                    >
                      <AmountIcon width={16} height={16} />

                      <Typography pl={1} fontSize="11px" fontWeight="600">
                        {`LPG: ${numberToRupeeFormat(lpgGasPrice)}`}
                      </Typography>
                    </Grid>
                  )}
                  {cngGasPrice > 0 && (
                    <Grid
                      item
                      xs={6}
                      sx={{ display: 'flex', alignItems: 'center' }}
                    >
                      <AmountIcon width={16} height={16} />

                      <Typography pl={1} fontSize="11px" fontWeight="600">
                        {`CNG: ${numberToRupeeFormat(cngGasPrice)}`}
                      </Typography>
                    </Grid>
                  )}

                  {oilPrice > 0 && (
                    <Grid
                      item
                      xs={6}
                      sx={{ display: 'flex', alignItems: 'center' }}
                    >
                      <AmountIcon width={16} height={16} />

                      <Typography pl={1} fontSize="11px" fontWeight="600">
                        {`Oil: ${numberToRupeeFormat(oilPrice)}`}
                      </Typography>
                    </Grid>
                  )}
                </Grid>
              </Grid>
            </Grid>
          </Grid>

          {isUpdateAccess && (
            <Grid
              container
              display="flex"
              justifyContent="center"
              alignItems="center"
            >
              <Grid item xs={6} style={{ maxWidth: 'fit-content' }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    background: '#EBF6FF',
                    borderRadius: '12px',
                    padding: '4px 10px',
                    mr: 1,
                    cursor: 'pointer',
                  }}
                  onClick={() => setEditData(value)}
                >
                  <Typography
                    sx={{
                      ...price_card_style.insightsTextSxx,
                    }}
                  >
                    Update Fuel Price
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6} style={{ maxWidth: 'fit-content' }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    background: '#EBF6FF',
                    borderRadius: '12px',
                    padding: '4px 10px',
                    mr: 1,
                    cursor: 'pointer',
                  }}
                  onClick={() => viewPriceLog(value)}
                >
                  <Typography
                    sx={{
                      ...price_card_style.insightsTextSxx,
                    }}
                  >
                    View Price Log
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          )}
        </Grid>
      </Box>
    </Box>
  );
}

PriceCard.propTypes = {
  companyName: PropTypes.string,
  showCompanyName: PropTypes.bool,
  locationName: PropTypes.string,
  showLocationName: PropTypes.bool,
  petrolPrice: PropTypes.number,
  speedPetrolPrice: PropTypes.number,
  dieselPrice: PropTypes.number,
  lpgGasPrice: PropTypes.number,
  cngGasPrice: PropTypes.number,
  oilPrice: PropTypes.number,
  setEditData: PropTypes.func,
  viewPriceLog: PropTypes.func,
};
