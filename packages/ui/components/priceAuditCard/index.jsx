/* eslint-disable react/jsx-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { Box, Grid, Typography } from '@mui/material';
import { numberToRupeeFormat } from '@petroleum/utils';
import PropTypes from 'prop-types';
import { React } from 'react';
import { CalenderColorIcon } from '../../atoms';
import {
  AmountIcon,
  DownWhiteIcon,
  FuelIcon,
  RightArrowWithoutBackgroundIcon,
  UpWhiteIcon,
  UserIcon,
} from '../../atoms/icons/iconSet4';
import { price_audit_card_style } from './style';

export function PriceAuditCard(props) {
  const {
    className,
    name = '',
    roleName = '',
    fuelName = '',
    createdDate = '',
    initialPrice = 0,
    updatedPrice = 0,
    priceDifference = 0,
    isInitialPrice = false,
    ...rest
  } = props;

  return (
    <Box
      sx={price_audit_card_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={price_audit_card_style.outlinedBox}>
        <Grid container>
          <Grid
            item
            xs={12}
            p={1}
            display="flex"
            justifyContent="space-between"
          >
            <Grid container>
              <Grid item xs={12} alignSelf="start">
                <Grid container>
                  <Grid
                    item
                    xs={12}
                    pb={1}
                    sx={{ display: 'flex', alignItems: 'center' }}
                  >
                    <UserIcon width={16} height={16} />

                    <Typography pl={0.75} fontSize="12px" fontWeight="600">
                      {name}
                    </Typography>
                    {roleName && (
                      <Typography
                        sx={{
                          ...price_audit_card_style.roleSx,
                        }}
                      >
                        (<span style={{ fontWeight: 600 }}>Role: </span>
                        {roleName})
                      </Typography>
                    )}
                  </Grid>
                  <Grid
                    item
                    xs={6}
                    sx={{ display: 'flex', alignItems: 'center' }}
                  >
                    <FuelIcon width={16} height={16} />

                    <Typography pl={1} fontSize="12px" fontWeight={600}>
                      {fuelName}
                    </Typography>
                  </Grid>

                  <Grid
                    item
                    xs={6}
                    sx={{ display: 'flex', alignItems: 'center' }}
                  >
                    <CalenderColorIcon
                      width={12}
                      height={12}
                      rootStyle={{ color: 'primary.main' }}
                    />

                    <Typography pl={1} sx={{ fontSize: '10px' }}>
                      {createdDate}
                    </Typography>
                  </Grid>

                  <Grid
                    item
                    xs={12}
                    pt={0.75}
                    sx={{ display: 'flex', alignItems: 'center' }}
                  >
                    <AmountIcon width={16} height={16} />

                    <Typography px={1} fontSize="10px">
                      {numberToRupeeFormat(initialPrice)}
                    </Typography>

                    {isInitialPrice ? (
                      <Typography fontSize="10px">
                        {'(Initial price)'}
                      </Typography>
                    ) : (
                      <>
                        <RightArrowWithoutBackgroundIcon />
                        <Typography px={1} fontSize="10px">
                          {numberToRupeeFormat(updatedPrice)}
                        </Typography>
                        {priceDifference !== 0 && (
                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              background:
                                priceDifference > 0 ? '#25C460' : '#F44F5A',
                              borderRadius: '12px',
                              padding: '4px 10px',
                              mr: 1,
                              cursor: 'pointer',
                            }}
                          >
                            <Typography
                              sx={price_audit_card_style.insightsTextSxx}
                            >
                              {numberToRupeeFormat(priceDifference)}
                            </Typography>
                            {priceDifference > 0 ? (
                              <UpWhiteIcon width={10} height={10} />
                            ) : (
                              <DownWhiteIcon width={10} height={10} />
                            )}
                          </Box>
                        )}
                      </>
                    )}
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

PriceAuditCard.propTypes = {
  className: PropTypes.object,
  name: PropTypes.string,
  roleName: PropTypes.string,
  fuelName: PropTypes.string,
  createdDate: PropTypes.string,
  initialPrice: PropTypes.number,
  updatedPrice: PropTypes.number,
  priceDifference: PropTypes.number,
  isInitialPrice: PropTypes.bool,
};
