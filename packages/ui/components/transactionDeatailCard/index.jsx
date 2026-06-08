/* eslint-disable react/jsx-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { Box, Grid, IconButton, Typography } from '@mui/material';
import { numberToRupeeFormat } from '@petroleum/utils';
import PropTypes from 'prop-types';
import { React } from 'react';
import { SummaryEditIcon, SummaryTrashIcon } from '../../atoms';
import {
  AmountIcon,
  DividerShortIcon,
  FuelIcon,
  VehicleIcon,
} from '../../atoms/icons/iconSet4';
import { transactionDetailCard_style } from './style';

export function TransactionDetailCard(props) {
  const {
    index = -1,
    value = {},
    onClick = () => {},
    onClickEdit = () => {},
    transactionType = 1,
    rootStyle = {},
    className = '',
    deleteTransactionModalOpenFun = () => {},
    isView = false,
    ...rest
  } = props;

  return (
    <Box
      sx={transactionDetailCard_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={transactionDetailCard_style.outlinedBox}>
        <Grid container>
          <Grid
            item
            xs={isView ? 12 : 10}
            p={1}
            pr={0}
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Grid container>
              <Grid item xs={12} alignSelf="start">
                <Grid container alignItems="center">
                  {transactionType === 2 ? (
                    <Grid
                      item
                      xs={12}
                      sx={{ display: 'flex', alignItems: 'center', pt: 0.5 }}
                    >
                      <AmountIcon width={16} height={16} />
                      <Typography pl={0.5} fontSize="11px" fontWeight="600">
                        {`Payment: ${numberToRupeeFormat(value?.paymentAmount)}`}
                      </Typography>
                    </Grid>
                  ) : (
                    <>
                      <Grid
                        item
                        xs={4}
                        sx={{ display: 'flex', alignItems: 'center', pt: 0.5 }}
                      >
                        <FuelIcon width={16} height={16} />
                        <Typography pl={0.5} fontSize="11px" fontWeight="600">
                          {value?.pumpName}
                        </Typography>
                      </Grid>
                      <Grid
                        item
                        xs={4}
                        sx={{ display: 'flex', alignItems: 'center', pt: 0.5 }}
                      >
                        <AmountIcon width={16} height={16} />
                        <Typography pl={0.5} fontSize="11px" fontWeight="600">
                          {`${value?.fuelPrice} per ltr`}
                        </Typography>
                      </Grid>
                      <Grid
                        item
                        xs={4}
                        sx={{ display: 'flex', alignItems: 'center', pt: 0.5 }}
                      >
                        <VehicleIcon width={16} height={16} />
                        <Typography pl={0.5} fontSize="11px" fontWeight="600">
                          {value?.vehicleNumber}
                        </Typography>
                      </Grid>

                      <Grid
                        item
                        xs={12}
                        sx={{ display: 'flex', alignItems: 'center', pt: 0.5 }}
                      >
                        <AmountIcon width={16} height={16} />
                        <Typography pl={0.5} fontSize="11px" fontWeight="600">
                          {`Purchased: ${numberToRupeeFormat(value?.purchaseAmount)}`}
                        </Typography>

                        <DividerShortIcon width={16} height={16} />
                        <Typography fontSize="10px">{`Quantity in ltr: ${value?.purchaseFuelQuantity}`}</Typography>
                      </Grid>
                    </>
                  )}
                </Grid>
              </Grid>
            </Grid>
          </Grid>
          {!isView && (
            <Grid item xs={2} p={1} display="flex" justifyContent="center">
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <IconButton
                  disableRipple
                  onClick={() => deleteTransactionModalOpenFun(index)}
                  sx={{ pl: 0 }}
                >
                  <SummaryTrashIcon />
                </IconButton>
                <IconButton
                  disableRipple
                  onClick={() => {
                    onClickEdit(index, value);
                  }}
                  sx={{ pl: 0.5 }}
                >
                  <SummaryEditIcon />
                </IconButton>
              </Box>
            </Grid>
          )}
        </Grid>
      </Box>
    </Box>
  );
}

TransactionDetailCard.propTypes = {
  transactionType: PropTypes.number,
  onClick: PropTypes.func,
  onClickEdit: PropTypes.func,
};
