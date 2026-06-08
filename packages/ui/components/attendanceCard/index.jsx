/* eslint-disable react/jsx-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { Box, Grid, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { React } from 'react';
import {
  AmountIcon,
  RightArrowIcon,
  RoleIcon,
  WorksheetDateIcon,
  WorksheetTimeIcon,
} from '../../atoms/icons/iconSet4';
import { TruncatedText } from '../truncateText';
import { attendance__card_style } from './style';

export function AttendanceCard(props) {
  const {
    className,
    setViewData,
    objectData,
    rootStyle,
    name = '',
    workingHours = '',
    collectedAmount = '',
    collectedAmountIconName = '',
    roleName = '',
    ...rest
  } = props;

  const viewClick = async (value) => {
    await setViewData(value);
  };

  return (
    <Box
      sx={attendance__card_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={attendance__card_style.outlinedBox}>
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
                      {name}
                    </Typography>
                  </Grid>
                  <Grid
                    item
                    xs={4}
                    sx={{ display: 'flex', alignItems: 'center' }}
                  >
                    <WorksheetTimeIcon width={16} height={16} />

                    <TruncatedText
                      text={workingHours ?? ''}
                      maxLength={16}
                      trucktextStyle={{
                        pl: 0.5,
                        fontSize: '12px',
                        color: 'text.hint',
                        whiteSpace: 'nowrap',
                      }}
                    />
                  </Grid>
                  {collectedAmountIconName && (
                    <Grid
                      item
                      xs={4}
                      sx={{ display: 'flex', alignItems: 'center' }}
                    >
                      <AmountIcon width={16} height={16} />

                      <TruncatedText
                        text={collectedAmount ?? ''}
                        maxLength={16}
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

              <Grid item xs={12} alignSelf="end">
                <Grid
                  container
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  my={1}
                >
                  <>
                    <Grid
                      item
                      xs={7}
                      sx={{ display: 'flex', alignItems: 'center' }}
                    >
                      <RoleIcon width={16} height={16} />

                      <TruncatedText
                        text={roleName ?? ''}
                        maxLength={32}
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
                      xs={5}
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
                            ...attendance__card_style.insightsTextSxx,
                            pr: 1,
                          }}
                        >
                          View worksheet
                        </Typography>

                        <RightArrowIcon />
                      </Box>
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

AttendanceCard.propTypes = {
  className: PropTypes.object,
  rootStyle: PropTypes.object,
  name: PropTypes.string,
  description: PropTypes.string,
  secondDescription: PropTypes.string,
  secondDescriptionIconName: PropTypes.string,
};
