/* eslint-disable no-lonely-if */

import { Box, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { BackIcon, Button } from '../../atoms';
import { AddOutlineIcon, ClearIcon } from '../../atoms/icons/iconSet4';
import { screenlayout_style } from './style';

function Screenlayout(props) {
  const {
    className = '',
    children,
    title = '',
    titleChildren,
    backRequired = false,
    backRoute,
    backRouteFnc = () => {},
    titleRequired = true,
    footer,
    notshowFooter,
    rootStyle = {},
    appBarStyle = {},
    childrenStyle = {},
    footerStyle = {},
    titleStyle = {},
    setTabIndex = () => {},
    stateValue,
    backIconStyle = {},
    back = false,
    save = false,
    saveStyle = {},
    saveOnClick = () => {},
    backOnClick = () => {},
    underTabSx = {},
    fill = '#fff',
    tabStyle = {},
    masterchildStyle = {},
    isDrawerFooter,
    drawerChildren,
    footerdDrawerChildren,
    isShowChildFooter,
    appBarSecChildRootStyle = {},
    appBarFirstChildRootStyle = {},
    viewOnlyChid,
    drawerChildrenStyle = {},
    viewProfile,
    onViewProfile = () => {},
    headerRootStyle = {},
    buttonName = '',
    icon = 'add',
    buttonFnc,
    buttonRequired = false,
    tabRequired = false,
    tabData = [],
    tabIndex = '',
    ...rest
  } = props;

  const navigate = useNavigate();

  return (
    <Box
      sx={{ ...screenlayout_style.rootSx, ...rootStyle }}
      className={`${className}`}
      {...rest}
    >
      {' '}
      <Box>
        <Box sx={{ ...screenlayout_style.appBarSx, ...appBarStyle }}>
          <Box>
            <Box>
              <Box
                sx={{
                  ...screenlayout_style.totalScreenSx,
                  pb: tabRequired ? 2 : 0,
                }}
              >
                {backRequired && (
                  <BackIcon
                    id="back"
                    fill={fill}
                    rootStyle={{
                      ...screenlayout_style.backIconSx,
                      ...backIconStyle,
                    }}
                    onClick={() => {
                      if (backRoute && backRoute.length > 0) {
                        navigate(backRoute);
                      } else if (backRouteFnc) {
                        backRouteFnc();
                      } else {
                        navigate(-1);
                      }
                    }}
                  />
                )}

                <Box
                  sx={{
                    ...screenlayout_style.headerSx,
                    ...headerRootStyle,
                  }}
                >
                  {' '}
                  {titleRequired && (
                    <Typography
                      sx={{
                        ...screenlayout_style.titleSx,
                        ...titleStyle,
                      }}
                      variant="body1"
                      color="common.white"
                    >
                      {title}
                    </Typography>
                  )}
                  {buttonRequired && (
                    <Button
                      sx={{
                        bgcolor: 'white',
                        color: 'primary.main',
                        borderRadius: '8px',
                        '&:hover': {
                          bgcolor: 'primary.lighter',
                        },
                        border: '2px solid',
                        borderColor: 'primary.lighter',
                        width: 'auto',
                        padding: '0px',
                        fontSize: '10px',
                        padding: '4px 10px',
                      }}
                      onClick={() => buttonFnc()}
                    >
                      {icon === 'add' ? (
                        <AddOutlineIcon width={16} height={16} />
                      ) : icon === 'clear' ? (
                        <ClearIcon width={16} height={16} />
                      ) : (
                        <></>
                      )}
                      {buttonName}
                    </Button>
                  )}
                </Box>

                {/* BACK BUTTON */}
                {back && (
                  <Button
                    sx={{
                      bgcolor: 'white',
                      color: 'primary.main',
                      borderRadius: '8px',
                      '&:hover': {
                        bgcolor: 'primary.lighter',
                      },
                      border: '2px solid',
                      borderColor: 'primary.lighter',
                      width: '100px',
                    }}
                    onClick={() => backOnClick()}
                  >
                    Back
                  </Button>
                )}

                {/* SAVE BUTTON */}
                {save && (
                  <Button
                    sx={{
                      bgcolor: 'white',
                      color: 'primary.main',
                      borderRadius: '8px',
                      '&:hover': {
                        bgcolor: 'primary.lighter',
                      },
                      border: '2px solid',
                      borderColor: 'primary.lighter',
                      width: '100px',
                      ...saveStyle,
                    }}
                    onClick={() => saveOnClick()}
                  >
                    SAVE
                  </Button>
                )}
              </Box>
              {/* Data Tab */}
              {tabRequired && (
                <DataTabs
                  tabIndex={tabIndex}
                  setTabIndex={setTabIndex}
                  tabs={tabData}
                  underTabSx={underTabSx}
                  tabStyle={tabStyle}
                />
              )}
            </Box>
          </Box>
        </Box>
      </Box>
      {/* Children */}
      <Box
        sx={
          !notshowFooter
            ? {
                ...screenlayout_style.childrenSx,
                ...childrenStyle,
                pb: 11.5,
                pt: 8,
                ...masterchildStyle,
              }
            : {
                ...screenlayout_style.childrenSx,
                ...childrenStyle,
                pt: 8,
                ...masterchildStyle,
              }
        }
      >
        {children}
      </Box>
      <Box>
        {isDrawerFooter ? (
          <Box>
            {isShowChildFooter && (
              <Box
                sx={{
                  ...drawerChildrenStyle,
                }}
              >
                {drawerChildren}
              </Box>
            )}

            {!notshowFooter && (
              <Box
                sx={{
                  ...screenlayout_style.footerSx,
                  ...footerStyle,
                }}
              >
                {footerdDrawerChildren}
              </Box>
            )}
          </Box>
        ) : (
          <Box>
            {!notshowFooter && (
              <Box sx={{ ...screenlayout_style.footerSx, ...footerStyle }}>
                {footer}
              </Box>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
}

export { Screenlayout };
Screenlayout.propTypes = {
  title: PropTypes.string,
  backRequired: PropTypes.any,
  backRoute: PropTypes.any,
  backRouteFnc: PropTypes.func,
  stateValue: PropTypes.any,
  titleRequired: PropTypes.bool,
  children: PropTypes.any,
  footer: PropTypes.any,
  tabData: PropTypes.array,
  onClick: PropTypes.func,
  className: PropTypes.node,
  sx: PropTypes.object,
  notshowFooter: PropTypes.bool,
  rootStyle: PropTypes.object,
  appBarStyle: PropTypes.object,
  childrenStyle: PropTypes.object,
  footerStyle: PropTypes.object,
  tabIndex: PropTypes.string,
  setTabIndex: PropTypes.func,
  backIconStyle: PropTypes.object,
  titleStyle: PropTypes.object,
  back: PropTypes.bool,
  save: PropTypes.bool,
  saveStyle: PropTypes.object,
  saveOnClick: PropTypes.func,
  backOnClick: PropTypes.func,
  masterchildStyle: PropTypes.object,
  isDrawerFooter: PropTypes.bool,
  drawerChildren: PropTypes.element,
  footerdDrawerChildren: PropTypes.element,
  isShowChildFooter: PropTypes.bool,
  appBarSecChildRootStyle: PropTypes.object,
  appBarFirstChildRootStyle: PropTypes.object,
  viewOnlyChid: PropTypes.any,
  drawerChildrenStyle: PropTypes.object,
  viewProfile: PropTypes.bool,
  onViewProfile: PropTypes.func,
  headerRootStyle: PropTypes.object,
  underTabSx: PropTypes.object,
  fill: PropTypes.string,
  tabStyle: PropTypes.object,
  titleChildren: PropTypes.element,
  tabRequired: PropTypes.bool,
  tabData: PropTypes.array,
  tabIndex: PropTypes.string,
};
