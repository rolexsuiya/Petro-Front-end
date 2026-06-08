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
  BranchIcon,
  CompanyIcon,
  FuelIcon,
  LocationIcon,
} from '../../atoms/icons/iconSet4';
import { TruncatedText } from '../truncateText';
import { fuel_stock_card_style } from './style';

export function FuelStockCard(props) {
  const {
    className,
    rootStyle,
    companyName = '',
    locationName = '',
    branchName = '',
    petrolStock = 0,
    petrolStockData = '',
    speedPetrolStock = 0,
    speedPetrolStockData = '',
    dieselStock = 0,
    dieselStockData = '',
    lpgGasStock = 0,
    lpgGasStockData = '',
    cngGasStock = 0,
    cngGasStockData = '',
    oilStock = 0,
    oilStockData = '',
    isStockAvailable = true,
    objectData = {},
    viewLogClick,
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

  const viewLogClickFnc = (value) => {
    setAnchorEl(null);
    viewLogClick(value);
  };

  return (
    <Box sx={fuel_stock_card_style.rootSx} className={`${className}`} {...rest}>
      <Box sx={fuel_stock_card_style.outlinedBox}>
        <Grid container sx={{ rowGap: '5px' }}>
          <Grid item xs={isStockAvailable && options.length > 0 ? 11 : 12}>
            <Grid container>
              {/* COMPANY NAME */}
              {companyName && (
                <Grid
                  item
                  xs={4}
                  sx={{ display: 'flex', alignItems: 'center' }}
                >
                  <CompanyIcon width={16} height={16} />
                  {/* <Typography pl={1} fontSize="14px" fontWeight="600">
                {companyName}
              </Typography> */}
                  <TruncatedText
                    text={companyName ?? ''}
                    maxLength={12}
                    trucktextStyle={{
                      pl: 0.5,
                      fontSize: '12px',
                      color: 'text.primary',
                      whiteSpace: 'nowrap',
                    }}
                  />
                </Grid>
              )}
              {/* LOCATION NAME */}
              {locationName && (
                <Grid
                  item
                  xs={4}
                  sx={{ display: 'flex', alignItems: 'center' }}
                >
                  <LocationIcon width={16} height={16} />
                  {/* <Typography pl={1} fontSize="14px" fontWeight="600">
                {locationName}
              </Typography> */}
                  <TruncatedText
                    text={locationName ?? ''}
                    maxLength={13}
                    trucktextStyle={{
                      pl: 0.5,
                      fontSize: '12px',
                      color: 'text.primary',
                      whiteSpace: 'nowrap',
                    }}
                  />
                </Grid>
              )}
              {/* BRANCH NAME */}
              {branchName && (
                <Grid
                  item
                  xs={4}
                  sx={{ display: 'flex', alignItems: 'center' }}
                >
                  <BranchIcon width={16} height={16} />
                  {/* <Typography pl={1} fontSize="14px" fontWeight="600">
                {branchName}
              </Typography> */}
                  <TruncatedText
                    text={branchName ?? ''}
                    maxLength={13}
                    trucktextStyle={{
                      pl: 0.5,
                      fontSize: '12px',
                      color: 'text.primary',
                      whiteSpace: 'nowrap',
                    }}
                  />
                </Grid>
              )}
            </Grid>
          </Grid>
          {isStockAvailable && options.length > 0 && (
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
                    {options?.includes('View Log') && (
                      <MenuItem
                        id="View"
                        key="View"
                        onClick={() => viewLogClickFnc(objectData)}
                        onClose={handleOnClose}
                      >
                        View Log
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

          {petrolStock > 0 && (
            <Grid item xs={12} sx={{ display: 'flex', alignItems: 'center' }}>
              <FuelIcon width={16} height={16} />
              <Typography pl={1} fontSize="11px">
                {petrolStockData}
              </Typography>
            </Grid>
          )}

          {speedPetrolStock > 0 && (
            <Grid item xs={12} sx={{ display: 'flex', alignItems: 'center' }}>
              <FuelIcon width={16} height={16} />
              <Typography pl={1} fontSize="11px">
                {speedPetrolStockData}
              </Typography>
            </Grid>
          )}

          {dieselStock > 0 && (
            <Grid item xs={12} sx={{ display: 'flex', alignItems: 'center' }}>
              <FuelIcon width={16} height={16} />
              <Typography pl={1} fontSize="11px">
                {dieselStockData}
              </Typography>
            </Grid>
          )}

          {lpgGasStock > 0 && (
            <Grid item xs={12} sx={{ display: 'flex', alignItems: 'center' }}>
              <FuelIcon width={16} height={16} />
              <Typography pl={1} fontSize="11px">
                {lpgGasStockData}
              </Typography>
            </Grid>
          )}

          {cngGasStock > 0 && (
            <Grid item xs={12} sx={{ display: 'flex', alignItems: 'center' }}>
              <FuelIcon width={16} height={16} />
              <Typography pl={1} fontSize="11px">
                {cngGasStockData}
              </Typography>
            </Grid>
          )}

          {oilStock > 0 && (
            <Grid item xs={12} sx={{ display: 'flex', alignItems: 'center' }}>
              <FuelIcon width={16} height={16} />
              <Typography pl={1} fontSize="11px">
                {oilStockData}
              </Typography>
            </Grid>
          )}
        </Grid>
        {!isStockAvailable && (
          <Grid
            container
            sx={{
              display: 'flex',
              alignItems: 'center',
              // justifyContent: 'center',
              pt: 1,
            }}
          >
            <Typography
              fontSize={10}
              fontWeight={400}
              sx={{
                // padding: '8px 0px 18px 0px',
                color: 'text.secondary',
              }}
            >
              {'No stock found'}
            </Typography>
          </Grid>
        )}
      </Box>
    </Box>
  );
}

FuelStockCard.propTypes = {
  className: PropTypes.object,
  rootStyle: PropTypes.object,
  companyName: PropTypes.string,
  locationName: PropTypes.string,
  branchName: PropTypes.string,

  petrolStock: PropTypes.string,
  speedPetrolStock: PropTypes.string,
  dieselStock: PropTypes.string,
  lpgGasStock: PropTypes.string,
  cngGasStock: PropTypes.string,
  oilStock: PropTypes.string,
};
