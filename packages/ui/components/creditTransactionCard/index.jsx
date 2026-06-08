/* eslint-disable react/jsx-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { Box, Grid, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { React } from 'react';
import {
  AmountIcon, IncomeArrowIcon,
  OutgoingArrowIcon, WorksheetDateIcon
} from '../../atoms/icons/iconSet4';
import { TruncatedText } from '../truncateText';
import { trans_card_style } from './style';

export function CreditTransactionCard(props) {
  const {
    className,
    setViewData,
    objectData,
    rootStyle,
    transactionType = '',
    transactionDate = '',
    transactionAmount = '',
    viewName = 'View',
    ...rest
  } = props;

  const viewClick = async (value) => {
    await setViewData(value);
  };

  return (
    <Box sx={trans_card_style.rootSx} className={`${className}`} {...rest}>
      <Box sx={trans_card_style.outlinedBox}>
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
                    xs={4}
                    sx={{ display: 'flex', alignItems: 'center' }}
                  >
                    <WorksheetDateIcon width={16} height={16} />

                    <Typography pl={1} fontSize="13px" fontWeight="600">
                      {transactionDate}
                    </Typography>
                  </Grid>
                  <Grid
                    item
                    xs={7}
                    sx={{ display: 'flex', alignItems: 'center' }}
                  >
                    <AmountIcon width={16} height={16} />

                    <TruncatedText
                      text={transactionAmount ?? ''}
                      maxLength={36}
                      trucktextStyle={{
                        px: 0.5,
                        fontSize: '12px',
                        color: 'text.hint',
                        whiteSpace: 'nowrap',
                      }}
                    />
                    {transactionType === 1 ? (
                      <OutgoingArrowIcon />
                    ) : (
                      <IncomeArrowIcon />
                    )}
                  </Grid>

                  <Grid
                    item
                    xs={1}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'end',
                    }}
                  >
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
                      onClick={() => viewClick(objectData)}
                    >
                      <Typography
                        sx={{
                          ...trans_card_style.insightsTextSxx,
                          // pr: 1,
                        }}
                      >
                        {viewName}
                      </Typography>

                      {/* <RightArrowIcon /> */}
                    </Box>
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

CreditTransactionCard.propTypes = {
  className: PropTypes.object,
  rootStyle: PropTypes.object,
  transactionDate: PropTypes.string,
  viewName: PropTypes.string,
};
