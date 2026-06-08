/* eslint-disable react/jsx-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { Box, Grid, IconButton, Typography } from '@mui/material';
import { numberToRupeeFormat, timeDiffCalc1 } from '@petroleum/utils';
import PropTypes from 'prop-types';
import { React } from 'react';
import { SummaryEditIcon, SummaryTrashIcon } from '../../atoms';
import {
  AmountIcon,
  DividerShortIcon,
  FuelIcon, WorksheetTimeIcon
} from '../../atoms/icons/iconSet4';
import { worksheetDetailCard_style } from './style';

export function WorksheetDetailCard(props) {
  const {
    isFuelPumpAttendant = false,
    index = -1,
    value = {},
    pumpNumber = '',
    pumpName = '',
    price = 0,
    startTime = '',
    endTime = '',
    amount = 0,
    quantity = 0,
    onClick = () => {},
    onClickEdit = () => {},
    rootStyle = {},
    className = '',
    DeleteWorksheetModalOpenFun = () => {},
    isView = false,
    ...rest
  } = props;

  return (
    <Box
      sx={worksheetDetailCard_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={worksheetDetailCard_style.outlinedBox}>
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
                  {pumpNumber && (
                    <Grid
                      item
                      xs={4}
                      sx={{ display: 'flex', alignItems: 'center' }}
                    >
                      <FuelIcon width={16} height={16} />

                      <Typography pl={1} fontSize="11px" fontWeight="600">
                        {`${pumpNumber} - ${pumpName}`}
                        {/* (${numberToRupeeFormat(price)}) */}
                      </Typography>
                    </Grid>
                  )}
                  <Grid
                    item
                    xs={8}
                    sx={{ display: 'flex', alignItems: 'center' }}
                  >
                    <WorksheetTimeIcon width={16} height={16} />

                    <Typography
                      sx={{ fontSize: '10px', fontWeight: '600', pl: 1 }}
                    >
                      {`${startTime} - ${endTime}`}
                    </Typography>
                    <DividerShortIcon width={16} height={16} />
                    <Typography fontSize="10px">
                      {timeDiffCalc1(startTime, endTime)}
                    </Typography>
                  </Grid>
                  {isFuelPumpAttendant && (
                    <>
                      <Grid
                        item
                        xs={12}
                        sx={{ display: 'flex', alignItems: 'center', pt: 0.5 }}
                      >
                        <AmountIcon width={16} height={16} />
                        <Typography pl={1} fontSize="11px" fontWeight="600">
                          {numberToRupeeFormat(amount)}
                        </Typography>

                        <DividerShortIcon width={16} height={16} />
                        <Typography fontSize="10px">{`Quantity in ltr: ${quantity}`}</Typography>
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
                  onClick={() => DeleteWorksheetModalOpenFun(index)}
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

WorksheetDetailCard.propTypes = {
  pumpNumber: PropTypes.string,
  pumpName: PropTypes.string,
  price: PropTypes.number,
  startTime: PropTypes.string,
  endTime: PropTypes.string,
  amount: PropTypes.number,
  quantity: PropTypes.number,
  onClick: PropTypes.func,
  onClickEdit: PropTypes.func,
};
