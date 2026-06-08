/* eslint-disable react/jsx-key */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import { Box, Grid, IconButton, Typography } from '@mui/material';
import Fade from '@mui/material/Fade';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PropTypes from 'prop-types';
import { React, useState } from 'react';
import { ThreeDotsMenuIcon } from '../../atoms';
import {
  AmountIcon,
  BranchIcon,
  FuelIcon,
  UserIcon,
  WorksheetDateIcon,
} from '../../atoms/icons/iconSet4';
import { TruncatedText } from '../truncateText';
import { fuel_stock_audit_card_style } from './style';

export function FuelStockAuditCard(props) {
  const {
    className,
    rootStyle,
    fuelTypeName = '',
    auditDate = '',
    amount = '',
    initialStock = '',
    purchaseStock = '',
    closingStock = '',
    createdBy = '',
    objectData = {},
    viewDetailsClick,
    options = [],
    ...rest
  } = props;

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleOnClose = () => {
    setAnchorEl(null);
  };

  const viewClickFnc = (value) => {
    setAnchorEl(null);
    viewDetailsClick(value);
  };

  return (
    <Box
      sx={fuel_stock_audit_card_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={fuel_stock_audit_card_style.outlinedBox}>
        <Grid container sx={{ rowGap: '5px' }}>
          <Grid item xs={options.length > 0 ? 11 : 12}>
            <Grid container sx={{ rowGap: '5px' }}>
              {/* FUEL TYPE NAME */}

              <Grid item xs={6} sx={{ display: 'flex', alignItems: 'center' }}>
                <FuelIcon width={16} height={16} />

                <Typography pl={1} fontSize="12px" fontWeight={600}>
                  {fuelTypeName}
                </Typography>
              </Grid>

              {/*  AUDIT DATE */}
              <Grid item xs={6} sx={{ display: 'flex', alignItems: 'center' }}>
                <WorksheetDateIcon width={16} height={16} />

                <Typography pl={1} fontSize="12px" fontWeight={600}>
                  {auditDate}
                </Typography>
              </Grid>

              {/* AMOUNT */}
              <Grid item xs={6} sx={{ display: 'flex', alignItems: 'center' }}>
                <AmountIcon width={16} height={16} />

                <Typography pl={1} fontSize="11px">
                  {`${purchaseStock} ltr (+${initialStock} ltr=${closingStock} ltr)`}
                </Typography>
              </Grid>

              {/* AMOUNT */}
              <Grid item xs={6} sx={{ display: 'flex', alignItems: 'center' }}>
                <AmountIcon width={16} height={16} />

                <Typography pl={1} fontSize="11px">
                  {amount}
                </Typography>
              </Grid>
            </Grid>
          </Grid>
          {options.length > 0 && (
            <Grid item xs={1} display="flex" justifyContent="end">
              <Box sx={{ cursor: 'pointer' }}>
                <Box>
                  <IconButton
                    disableRipple
                    onClick={(e) => handleClick(e)}
                    size="small"
                    sx={{ ml: 2, padding: '10px' }}
                    aria-controls={open ? 'fade-menu' : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? 'true' : undefined}
                  >
                    <ThreeDotsMenuIcon id="more" />
                  </IconButton>
                  <Menu
                    id="fade-menu"
                    MenuListProps={{
                      'aria-labelledby': 'fade-button',
                    }}
                    PaperProps={{
                      elevation: 0,
                      sx: {
                        overflow: 'visible',
                        filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
                        mt: 1.5,
                        '& .MuiAvatar-root': {
                          width: 32,
                          height: 32,
                          ml: -0.5,
                          mr: 1,
                        },
                        '&:before': {
                          content: '""',
                          display: 'block',
                          position: 'absolute',
                          top: 0,
                          right: 14,
                          width: 10,
                          height: 10,
                          bgcolor: 'background.paper',
                          transform: 'translateY(-50%) rotate(45deg)',
                          zIndex: 0,
                        },
                      },
                    }}
                    transformOrigin={{
                      horizontal: 'right',
                      vertical: 'top',
                    }}
                    anchorOrigin={{
                      horizontal: 'right',
                      vertical: 'bottom',
                    }}
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleOnClose}
                    TransitionComponent={Fade}
                  >
                    {options?.includes('View Details') && (
                      <MenuItem
                        id="View"
                        key="View"
                        onClick={() => viewClickFnc(objectData)}
                        onClose={handleOnClose}
                      >
                        View Details
                      </MenuItem>
                    )}

                    {/* {options?.includes('Delete') && (
                          <MenuItem
                            id="delete"
                            key="Delete"
                            onClick={() => openPopUp(objectData)}
                          >
                            Delete
                          </MenuItem>
                        )} */}
                  </Menu>
                </Box>
              </Box>
            </Grid>
          )}

          <Grid item xs={12} sx={{ display: 'flex', alignItems: 'center' }}>
            <UserIcon width={16} height={16} />
            <Typography pl={1} fontSize="11px">
              {createdBy}
            </Typography>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

FuelStockAuditCard.propTypes = {
  className: PropTypes.object,
  rootStyle: PropTypes.object,
  fuelTypeName: PropTypes.string,
  auditDate: PropTypes.string,
  amount: PropTypes.string,

  initialStock: PropTypes.string,
  purchaseStock: PropTypes.string,
  closingStock: PropTypes.string,
  createdBy: PropTypes.string,
};
