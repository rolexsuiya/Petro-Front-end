import { Box, Grid, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useDashboard } from '@petroleum/store/dashboard';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt
} from '@petroleum/utils';
import 'odometer/themes/odometer-theme-default.css';
import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import Odometer from 'react-odometerjs';
import { useNavigate } from 'react-router-dom';
import {
  AdminIcon,
  BranchUserIcon,
  LocationUserIcon,
  RightArraoeOnlyIcon, UserIcon
} from '../../atoms/icons/iconSet4';
import { insightsCard_style } from './style';

export function UserInsightsCard(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();
  const odometerRefs = useRef([]);

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  // Store Data
  const { dashboardState } = useDashboard();

  // getInsightsData
  const insightsCard = checkRolePermission(
    'superAdmin_admin',
    authTokenData?.roles,
  )
    ? [
      {
        icon: <AdminIcon />,
        title: 'Admin User',
        count: dashboardState?.adminUserCount ?? 0,
        path: petroleumRoutes.adminUser,
      },
      {
        icon: <LocationUserIcon />,
        title: 'Location Manager',
        count: dashboardState?.locationManagerUserCount ?? 0,
        path: petroleumRoutes.locationManagerUser,
      },
      {
        icon: <BranchUserIcon />,
        title: 'Branch Manager',
        count: dashboardState?.branchManagerUserCount ?? 0,
        path: petroleumRoutes.branchManagerUser,
      },
      {
        icon: <UserIcon />,
        title: 'Employee',
        count: dashboardState?.employeeUserCount ?? 0,
        path: petroleumRoutes.employeeUser,
      },
    ]
    : checkRolePermission('locationManager', authTokenData?.roles)
      ? [
        {
          icon: <LocationUserIcon />,
          title: 'Location Manager',
          count: dashboardState?.locationManagerUserCount ?? 0,
          path: petroleumRoutes.locationManagerUser,
        },
        {
          icon: <BranchUserIcon />,
          title: 'Branch Manager',
          count: dashboardState?.branchManagerUserCount ?? 0,
          path: petroleumRoutes.branchManagerUser,
        },
        {
          icon: <UserIcon />,
          title: 'Employee',
          count: dashboardState?.employeeUserCount ?? 0,
          path: petroleumRoutes.employeeUser,
        },
      ]
      : checkRolePermission('branchManager', authTokenData?.roles)
        ? [
          {
            icon: <BranchUserIcon />,
            title: 'Branch Manager',
            count: dashboardState?.branchManagerUserCount ?? 0,
            path: petroleumRoutes.branchManagerUser,
          },
          {
            icon: <UserIcon />,
            title: 'Employee',
            count: dashboardState?.employeeUserCount ?? 0,
            path: petroleumRoutes.employeeUser,
          },
        ]
        : checkRolePermission('employee', authTokenData?.roles)
          ? [
            {
              icon: <UserIcon />,
              title: 'Employee',
              count: dashboardState?.employeeUserCount ?? 0,
              path: petroleumRoutes.employeeUser,
            },
          ]
          : [];

  const [viewPortValues, setViewPortValues] = useState(
    insightsCard.map(() => 0),
  );

  const clickUserInsight = (pathName) => {
    navigate(pathName);
  };

  useEffect(() => {
    odometerRefs.current = odometerRefs.current.slice(0, insightsCard?.length);

    const observerOptions = {
      threshold: [0.1],
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = odometerRefs.current.indexOf(entry.target);
          if (index !== -1) {
            const newValue = insightsCard?.[index]?.count;

            setViewPortValues((prev) => {
              const newValues = [...prev];
              newValues[index] = newValue;
              return newValues;
            });
          }
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );

    odometerRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      if (observer) {
        observer.disconnect();
      }
    };
  }, [insightsCard]);

  return (
    insightsCard?.length > 0 && (
      <Box sx={insightsCard_style.cardSx}>
        <Typography sx={insightsCard_style.insightsTextSx}>
          User Highlights
        </Typography>
        <Box sx={insightsCard_style.insightsWrapperSx}>
          {insightsCard.map((val, index) => (
            <Grid
              key={index}
              item
              xs={6}
              sx={insightsCard_style.card}
              onClick={() => clickUserInsight(val?.path)}
            >
              <Grid container>
                <Grid
                  item
                  xs={2}
                  sx={{ display: 'flex', alignItems: 'center' }}
                >
                  {val?.icon}
                </Grid>
                <Grid item xs={8}>
                  <Box mx={1}>
                    <Typography sx={insightsCard_style.membersTextSx}>
                      {val?.title}
                    </Typography>

                    <Typography
                      ref={(el) => (odometerRefs.current[index] = el)}
                      sx={insightsCard_style.numberSx}
                    >
                      <Odometer
                        value={viewPortValues[index]}
                        format="(,ddd).dd"
                        theme="default"
                        duration={1000} // Only animate if shouldAnimate is true
                      />
                    </Typography>
                  </Box>
                </Grid>
                <Grid
                  item
                  xs={2}
                  sx={{ display: 'flex', alignItems: 'center' }}
                >
                  <RightArraoeOnlyIcon />
                </Grid>
              </Grid>
            </Grid>
          ))}
        </Box>
      </Box>
    )
  );
}

UserInsightsCard.propTypes = {
  data: PropTypes.array,
  classes: PropTypes.object,
  sx: PropTypes.object,
  className: PropTypes.string,
};
