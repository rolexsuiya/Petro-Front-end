/* eslint-disable react/jsx-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { Box, Grid, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { React } from 'react';
import {
  AmountIcon,
  RoleIcon,
  WorksheetTimeIcon,
} from '../../atoms/icons/iconSet4';
import { TruncatedText } from '../truncateText';
import { attendance_role_wise_stats_card_style } from './style';

export function AttendanceRoleWiseStatsCard(props) {
  const {
    className,
    rootStyle,
    name = '',
    description = '',
    secondDescription = '',
    secondDescriptionIconName = '',
    ...rest
  } = props;

  return (
    <Box
      sx={attendance_role_wise_stats_card_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={attendance_role_wise_stats_card_style.outlinedBox}>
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
                    xs={12}
                    sx={{ display: 'flex', alignItems: 'center' }}
                  >
                    <RoleIcon width={16} height={16} />
                    <Typography pl={1} fontSize="14px" fontWeight="600">
                      {name}
                    </Typography>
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
                    <Grid item display="flex" xs={6} alignItems={'center'}>
                      <WorksheetTimeIcon width={16} height={16} />

                      <TruncatedText
                        text={description ?? ''}
                        maxLength={20}
                        trucktextStyle={{
                          pl: 0.5,
                          fontSize: '12px',
                          color: 'text.hint',
                          whiteSpace: 'nowrap',
                        }}
                      />
                    </Grid>

                    <Grid item display="flex" xs={6} alignItems={'center'}>
                      {secondDescriptionIconName && (
                        <AmountIcon width={16} height={16} />
                      )}
                      <TruncatedText
                        text={secondDescription ?? ''}
                        maxLength={12}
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

AttendanceRoleWiseStatsCard.propTypes = {
  className: PropTypes.object,
  rootStyle: PropTypes.object,
  name: PropTypes.string,
  description: PropTypes.string,
  secondDescription: PropTypes.string,
  secondDescriptionIconName: PropTypes.string,
};
