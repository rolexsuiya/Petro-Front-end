/* eslint-disable no-unused-vars */
import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import React from 'react';
import { filter_toggle_button_style } from './style';

function FilterToggleButton(props) {
  const {
    id,
    handleClick,
    key = '',
    label = '',
    value = '',
    filterType = '',
    filterData,
    rootStyle = {},
    color,
    ...rest
  } = props;

  return (
    <Box
      id={id}
      sx={
        filterData === value
          ? { ...filter_toggle_button_style.activeBoxSx, ...rootStyle }
          : { ...filter_toggle_button_style.boxSx, ...rootStyle }
      }
      key={key}
      onClick={() => handleClick(filterType, value, label)}
    >
      <Typography
        color={color ? color : 'common.black'}
        fontSize={10}
        fontWeight={500}
        noWrap
      >
        {label}
      </Typography>
    </Box>
  );
}

export { FilterToggleButton };

FilterToggleButton.propTypes = {
  id: PropTypes.string,
  buttonData: PropTypes.object,
  value: PropTypes.string,
  label: PropTypes.string,
  key: PropTypes.string,
  handleClick: PropTypes.func,
  filterType: PropTypes.string,
  filterData: PropTypes.any,
  rootStyle: PropTypes.object,
  color: PropTypes.any,
};
