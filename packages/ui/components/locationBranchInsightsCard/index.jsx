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
  BranchIcon,
  LocationIcon,
  RightArraoeOnlyIcon
} from '../../atoms/icons/iconSet4';
import { locationBranchInsightsCard_style } from './style';

export function LocationBranchInsightsCard(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();
  const odometerRefs = useRef([]);

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  // Store Data
  const { dashboardState } = useDashboard();

  // getInsightsData
  const insightsCard = checkRolePermission(
    'superAdmin_admin_locationManager',
    authTokenData?.roles,
  )
    ? [
      {
        icon: <LocationIcon />,
        title: 'Location',
        count: dashboardState?.locationCount ?? 0,
        path: petroleumRoutes.location,
      },
      {
        icon: <BranchIcon />,
        title: 'Branch',
        count: dashboardState?.branchCount ?? 0,
        path: petroleumRoutes.branch,
      },
    ]
    : checkRolePermission('branchManager', authTokenData?.roles)
      ? [
        {
          icon: <BranchIcon />,
          title: 'Branch',
          count: dashboardState?.branchCount ?? 0,
          path: petroleumRoutes.branch,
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
      <Box sx={locationBranchInsightsCard_style.cardSx}>
        <Typography sx={locationBranchInsightsCard_style.insightsTextSx}>
          {checkRolePermission(
            'superAdmin_admin_locationManager',
            authTokenData?.roles,
          )
            ? 'Location & Branch Highlights'
            : 'Branch Highlights'}
        </Typography>
        <Box sx={locationBranchInsightsCard_style.insightsWrapperSx}>
          {insightsCard.map((val, index) => (
            <Grid
              key={index}
              item
              xs={6}
              sx={locationBranchInsightsCard_style.card}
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
                    <Typography
                      sx={locationBranchInsightsCard_style.membersTextSx}
                    >
                      {val?.title}
                    </Typography>

                    <Typography
                      ref={(el) => (odometerRefs.current[index] = el)}
                      sx={locationBranchInsightsCard_style.numberSx}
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

LocationBranchInsightsCard.propTypes = {
  data: PropTypes.array,
  classes: PropTypes.object,
  sx: PropTypes.object,
  className: PropTypes.string,
};
