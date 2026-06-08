/* eslint-disable react/jsx-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { Box, Grid } from '@mui/material';
import PropTypes from 'prop-types';
import { React } from 'react';
import { AddressIcon, CompanyIcon, PinIcon } from '../../atoms/icons/iconSet4';
import { TruncatedText } from '../truncateText';
import { price_audit_location_card_style } from './style';

export function PriceAuditLocationCard(props) {
  const {
    className,
    rootStyle,
    companyName = '',
    locationName = '',
    locationAddress = '',
    ...rest
  } = props;

  return (
    <Box
      sx={price_audit_location_card_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={price_audit_location_card_style.outlinedBox}>
        <Grid container>
          <Grid
            item
            xs={12}
            p={1}
            display="flex"
            justifyContent="space-between"
            sx={{ cursor: 'pointer' }}
          >
            <Grid container>
              <Grid item xs={12} alignSelf="start">
                <Grid container>
                  <Grid
                    item
                    xs={6}
                    sx={{ display: 'flex', alignItems: 'center' }}
                  >
                    <CompanyIcon width={16} height={16} />
                    <TruncatedText
                      text={companyName ?? ''}
                      maxLength={20}
                      trucktextStyle={{
                        pl: 0.5,
                        fontSize: '12px',
                        color: 'text.hint',
                        whiteSpace: 'nowrap',
                      }}
                    />
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sx={{ display: 'flex', alignItems: 'center' }}
                  >
                    <PinIcon width={16} height={16} />
                    <TruncatedText
                      text={locationName ?? ''}
                      maxLength={20}
                      trucktextStyle={{
                        pl: 0.5,
                        fontSize: '12px',
                        color: 'text.hint',
                        whiteSpace: 'nowrap',
                      }}
                    />
                  </Grid>
                </Grid>
              </Grid>

              <Grid item xs={12} alignSelf="end">
                <Grid
                  container
                  display="flex"
                  justifyContent="space-between"
                  alignItems="end"
                  my={1}
                >
                  <>
                    <Grid item display="flex" xs={12} alignItems={'center'}>
                      <AddressIcon width={16} height={16} />

                      <TruncatedText
                        text={locationAddress ?? ''}
                        maxLength={40}
                        trucktextStyle={{
                          pl: 0.5,
                          fontSize: '12px',
                          color: 'text.hint',
                          whiteSpace: 'nowrap',
                        }}
                      />
                    </Grid>
                  </>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

PriceAuditLocationCard.propTypes = {
  className: PropTypes.object,
  rootStyle: PropTypes.object,
  companyName: PropTypes.string,
  locationName: PropTypes.string,
  locationAddress: PropTypes.string,
};
