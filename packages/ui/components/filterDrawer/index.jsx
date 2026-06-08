/* eslint-disable react/destructuring-assignment */
/* eslint-disable react/jsx-key */
import { Box, Grid, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import React from 'react';
import { Button } from '../../atoms';
import { Drawer } from '../../atoms/drawer';
import { FilterToggleButton } from '../filterToggleButton';
import { filter_drawer_style } from './style';

export function FilterDrawer(props) {
  const {
    className = '',
    filterShow,
    onApply = () => {},
    onCancel = () => {},
    filters = [],
    dateFilterData = [],
    handleClickFnc = () => {},
    IsBookAppoinmentReport,
    loading = false,
    height = '',
    ...rest
  } = props;

  return (
    <Box
      sx={{ ...filter_drawer_style.rootSx }}
      className={`${className}`}
      {...rest}
    >
      <Drawer
        show={filterShow}
        drawerRightClose
        onCloseDrawer={() => onCancel('cancel')}
        header="Filters"
        closeStyle={{
          // color: 'grey',
          height: '14px',
          width: '12px',
        }}
        headerStyle={{
          fontSize: '16px',
          fontWeight: 600,
          // color: 'common.black200',
          // textTransform: 'capitalize',
        }}
        height={height ?? 'auto'}
        rootStyle={filter_drawer_style.drawerSx}
        footer={
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              onClick={() => onCancel('reset')}
              disabled={loading}
              buttonStyle={filter_drawer_style.cancelBtnSx}
            >
              Reset
            </Button>
            <Button
              onClick={() => onApply()}
              loading={loading}
              buttonStyle={filter_drawer_style.applyBtnSx}
            >
              Apply
            </Button>
          </Box>
        }
      >
        {filters.map((val, i) => (
          <Box key={i} mt={1} mb={2}>
            <Typography fontSize={12} fontWeight={500}>
              {val?.name}
            </Typography>
            <Box sx={filter_drawer_style.suggestionSx} display="flex">
              <Grid container display="flex" columnSpacing={1}>
                {Array.isArray(val?.data) && val?.data?.length > 0 ? (
                  val?.data.map((value, index) => (
                    <Grid item>
                      <FilterToggleButton
                        id={`filter_${i}_${index}`}
                        key={`${i}_${index}`}
                        label={value?.label ?? ''}
                        value={value?.value ?? ''}
                        filterType={val?.keyName ?? ''}
                        handleClick={handleClickFnc}
                        filterData={val?.filterData}
                      />
                    </Grid>
                  ))
                ) : (
                  <Typography
                    fontSize={10}
                    fontWeight={400}
                    sx={{
                      padding: '8px 0px 8px 16px',
                      color: 'text.secondary',
                    }}
                  >
                    {val?.noDataFoundMessage ?? 'No data found'}
                  </Typography>
                )}
              </Grid>
            </Box>
          </Box>
        ))}
      </Drawer>
    </Box>
  );
}

FilterDrawer.propTypes = {
  className: PropTypes.string,
  filterShow: PropTypes.bool,
  onApply: PropTypes.func,
  onCancel: PropTypes.func,
  filters: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string,
      value: PropTypes.array,
    }),
  ),
  handleClickFnc: PropTypes.func,
  dateFilterData: PropTypes.array,
};
