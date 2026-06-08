import { Avatar, Badge, Box, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useProfile } from '@petroleum/store';
import { useNotification } from '@petroleum/store/notification';
import {
  checkRolePermission,
  getFirstLetterOfName,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PetroLogo } from '../../atoms';
import { NotificationIcon } from '../../atoms/icons/iconSet3';
import {
  HomeIcon,
  NoteWithPersonIcon,
  WorksheetIcon,
} from '../../atoms/icons/iconSet4';
import { layout_style } from './style';

function Layout(props) {
  const {
    className = '',
    appBarRequired = true,
    footBarRequired = true,
    children,
    rootStyle,
    appBarStyle,
    childrenStyle,
    footerStyle,
    layout = true,
    ...rest
  } = props;

  const navigate = useNavigate();
  const location = useLocation();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const { profileState } = useProfile();
  const { name, profilePicture } = profileState;

  const { notificationState } = useNotification();
  const { notificationData } = notificationState;

  const navItems = [
    {
      item: 'Worksheet',
      path: petroleumRoutes?.worksheet,
      icon: 'worksheet',
    },
    {
      item: 'Petro Home',
      path: petroleumRoutes?.home,
      icon: 'home',
    },
    {
      item: 'Attendance',
      path: petroleumRoutes?.attendance,
      icon: 'attendance',
    },
  ];

  const navIcons = {
    home: HomeIcon,
    worksheet: WorksheetIcon,
    attendance: NoteWithPersonIcon,
  };

  const handleClick = () => {
    navigate(petroleumRoutes?.notification);
  };

  const handleProfileClick = () => {
    navigate(petroleumRoutes?.profileView);
  };

  const onFooterPageClick = (type) => {
    if (type === 'Petro Home') {
      navigate(petroleumRoutes?.home);
    } else if (type === 'Worksheet') {
      navigate(petroleumRoutes?.worksheet);
    } else if (type === 'Attendance') {
      if (
        checkRolePermission(
          'superAdmin_admin_locationManager_branchManager',
          authTokenData?.roles,
        )
      ) {
        navigate(petroleumRoutes?.attendance);
      } else {
        navigate(`/attendance/${authTokenData?.userProfileId}`);
      }
    }
  };

  useEffect(() => {}, []);

  return (
    <Box
      sx={{ ...layout_style.rootSx, ...rootStyle }}
      className={`${className}`}
      {...rest}
    >
      {appBarRequired && (
        <Box sx={{ ...layout_style.appBarSx, ...appBarStyle }}>
          <Box>
            {layout && (
              <Box sx={{ alignItems: 'center', display: 'flex' }}>
                <PetroLogo
                  rootStyle={{
                    width: '100px',
                    height: '30px',
                  }}
                />
              </Box>
            )}
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box
              sx={{ cursor: 'pointer', mr: 1, mt: profilePicture ? 0 : 0.25 }}
              onClick={() => handleClick()}
              id="notification"
            >
              {notificationData?.filter((val) => val?.isRead === false)
                ?.length > 0 ? (
                <Badge
                  color="secondary"
                  overlap="circular"
                  sx={layout_style.notificationSx}
                  variant="dot"
                >
                  <NotificationIcon rootStyle={{ width: 20, height: 20 }} />
                </Badge>
              ) : (
                <NotificationIcon rootStyle={{ width: 20, height: 20 }} />
              )}
            </Box>
            <Box
              sx={{ cursor: 'pointer' }}
              onClick={() => handleProfileClick()}
              id="profile"
            >
              <Avatar
                variant="circular"
                src={profilePicture}
                sx={{ ...layout_style.profilepicSx }}
              />
            </Box>
          </Box>
        </Box>
      )}
      <Box
        sx={{
          ...layout_style.childrenSx,
          pt: appBarRequired && 5.5,
          ...childrenStyle,
          backgroundColor: 'primaryGreyishTints.50',
        }}
      >
        <Box sx={{ backgroundColor: 'primaryGreyishTints.50' }}>{children}</Box>
      </Box>
      {footBarRequired && (
        <Box sx={{ ...layout_style.footerNavBarSx, ...footerStyle }}>
          {navItems.map((navItem, i) => {
            const Icon = navIcons[navItem.icon];
            return (
              <Box
                key={navItem}
                sx={layout_style.navItemSx}
                onClick={() => onFooterPageClick(navItem?.item)}
              >
                <Icon
                  rootStyle={{
                    color:
                      navItem?.path === location?.pathname
                        ? 'primary.main'
                        : 'text.secondary',
                  }}
                  letter={getFirstLetterOfName(name)}
                />
                <Typography
                  variant="body1"
                  color="initial"
                  sx={{
                    ...layout_style.navItemTextSx,
                    color:
                      navItem?.path === location?.pathname
                        ? 'primary.main'
                        : 'text.secondary',
                  }}
                >
                  {navItem?.item}
                </Typography>
              </Box>
            );
          })}
        </Box>
      )}
    </Box>
  );
}

export { Layout };
