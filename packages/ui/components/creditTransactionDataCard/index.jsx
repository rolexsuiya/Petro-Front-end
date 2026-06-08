/* eslint-disable react/jsx-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { Avatar, Box, Grid, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { React } from 'react';
import { CalenderColorIcon } from '../../atoms';
import {
  AmountIcon,
  MobileIcon,
  WorksheetDateIcon,
} from '../../atoms/icons/iconSet4';
import { TruncatedText } from '../truncateText';
import { list_card_style } from './style';

export function CreditTransactionDataCard(props) {
  const {
    className,
    rootStyle,
    customCSSBg = false,
    customCSSBgOverDue = false,
    customCSSText = false,
    name = '',
    mobileNumber = '',
    date = '',
    dueIn = '',
    creditLimit = '',
    purchasedAmount = '',
    createdDate = '',
    updatedAt = '',
    imageURL = '',
    status = '',
    ...rest
  } = props;

  return (
    <Box sx={list_card_style.rootSx} className={`${className}`} {...rest}>
      <Box sx={list_card_style.outlinedBox}>
        <Grid
          container
          justifyContent="space-between"
          display="flex"
          alignItems="center"
        >
          <Grid item display="flex" alignItems="center">
            <Box display="flex" alignItems="center" sx={{ pt: 0.25, pl: 1 }}>
              <CalenderColorIcon rootStyle={{ color: 'text.hint' }} />
              <Typography
                sx={{
                  color: 'text.secondary',
                  fontSize: '10px',
                  ml: 0.5,
                }}
              >
                {createdDate}
              </Typography>
            </Box>

            {updatedAt && (
              <Box display="flex" alignItems="center" pl={1}>
                <CalenderColorIcon rootStyle={{ color: 'text.hint' }} />
                <Typography
                  sx={{
                    color: 'text.secondary',
                    fontSize: '10px',
                    ml: 0.5,
                  }}
                >
                  {updatedAt}
                </Typography>
              </Box>
            )}
          </Grid>
          {status && status?.length > 0 && (
            <Grid
              item
              display="flex"
              alignItems="center"
              sx={{ pt: 0.25, pr: 0.25 }}
            >
              <Box
                px={1}
                py={0.4}
                sx={
                  customCSSBg
                    ? { ...customCSSBg }
                    : status === 'Active'
                      ? { bgcolor: 'teal.50', borderRadius: 1 }
                      : { bgcolor: 'error.background', borderRadius: 1 }
                }
              >
                <Typography
                  fontSize={10}
                  fontWeight={500}
                  color={
                    customCSSText
                      ? customCSSText
                      : status === 'Active'
                        ? 'green.main'
                        : 'error.main'
                  }
                >
                  {status}
                </Typography>
              </Box>
            </Grid>
          )}
        </Grid>
        <Grid container>
          <Grid
            item
            xs={3}
            p={1}
            sx={{ display: 'flex', alignItems: 'center' }}
          >
            <Box
              sx={{
                width: '66px',
                backgroundColor: 'common.white',
                color: 'common.black',
                transition:
                  ' box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms',
                borderRadius: '4px',
                border: '1px solid',
                borderColor: 'divider',
                overflow: 'hidden',
              }}
            >
              <Box sx={list_card_style.ImageBoxSx}>
                <Avatar
                  variant="square"
                  src={imageURL}
                  sx={{ ...list_card_style.profilepicSx }}
                />
              </Box>
            </Box>
          </Grid>

          <Grid
            item
            xs={9}
            pb={1}
            pt={1}
            pl={0.2}
            display="flex"
            justifyContent="space-between"
          >
            <Grid container>
              <Grid item xs={12} alignSelf="start">
                <Grid container alignItems={'center'} display={'flex'} my={0.5}>
                  <Grid item xs={6} alignItems={'center'}>
                    <TruncatedText
                      text={name ?? ''}
                      maxLength={30}
                      trucktextStyle={{
                        pl: 0.5,
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'text.primary',
                        whiteSpace: 'nowrap',
                      }}
                    />
                  </Grid>

                  <Grid item xs={6} display={'flex'} alignItems={'center'}>
                    <MobileIcon width={16} height={16} />

                    <TruncatedText
                      text={mobileNumber ?? ''}
                      maxLength={14}
                      trucktextStyle={{
                        pl: 0.25,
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
                >
                  <Grid item display="flex" mb={1} xs={6} alignItems={'center'}>
                    <AmountIcon width={16} height={16} />

                    <TruncatedText
                      text={`${creditLimit ?? ''} CL`}
                      tooltipText={`${creditLimit ?? ''} Credit Limit`}
                      maxLength={36}
                      trucktextStyle={{
                        pl: 0.5,
                        fontSize: '12px',
                        color: 'text.hint',
                        whiteSpace: 'nowrap',
                      }}
                    />
                  </Grid>
                  <Grid item display="flex" mb={1} xs={6} alignItems={'center'}>
                    <AmountIcon width={16} height={16} />

                    <TruncatedText
                      text={`${purchasedAmount ?? ''} PA`}
                      tooltipText={`${purchasedAmount ?? ''} Purchased Amount`}
                      maxLength={36}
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
                    display="flex"
                    mb={1}
                    xs={12}
                    alignItems={'center'}
                  >
                    <WorksheetDateIcon width={16} height={16} />

                    <TruncatedText
                      text={date ?? ''}
                      maxLength={36}
                      trucktextStyle={{
                        pl: 0.5,
                        fontSize: '12px',
                        color: 'text.hint',
                        whiteSpace: 'nowrap',
                      }}
                    />
                    <Box
                      ml={1}
                      px={1}
                      py={0.4}
                      sx={
                        customCSSBgOverDue
                          ? { ...customCSSBgOverDue }
                          : date === 'Due today'
                            ? {
                                bgcolor: 'orangeTints.200',
                                borderRadius: 2,
                              }
                            : {
                                bgcolor: 'error.200',
                                borderRadius: 2,
                              }
                      }
                    >
                      <Typography
                        fontSize={10}
                        fontWeight={500}
                        color={
                          customCSSText
                            ? customCSSText
                            : date === 'Due today'
                              ? 'green.main'
                              : 'error.main'
                        }
                      >
                        {dueIn}
                      </Typography>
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

CreditTransactionDataCard.propTypes = {
  className: PropTypes.object,
  rootStyle: PropTypes.object,
  name: PropTypes.string,
  creditLimit: PropTypes.string,
  purchasedAmount: PropTypes.string,
  createdDate: PropTypes.string,
  handleEdit: PropTypes.func,
  handleDelete: PropTypes.func,
  objectData: PropTypes.object,
};
