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
  CompanyIcon,
  ContractIcon,
  RightArraoeOnlyIcon
} from '../../atoms/icons/iconSet4';
import { insightsCard_style } from './style';

export function CompanyInsightsCard(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();
  const odometerRefs = useRef([]);

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  // Store Data
  const { dashboardState } = useDashboard();

  // getInsightsData
  const insightsCard = checkRolePermission('superAdmin', authTokenData?.roles)
    ? [
      {
        icon: <CompanyIcon />,
        title: 'Companies',
        count: dashboardState?.companyCount ?? 0,
        path: petroleumRoutes.company,
      },
      {
        icon: <ContractIcon />,
        title: 'Contracts',
        count: dashboardState?.contractCount ?? 0,
        path: petroleumRoutes.contract,
      },
    ]
    : checkRolePermission('admin', authTokenData?.roles)
      ? [
        {
          icon: <ContractIcon />,
          title: 'Contracts',
          count: dashboardState?.contractCount ?? 0,
          path: petroleumRoutes.contract,
        },
      ]
      : [];

  const [viewPortValues, setViewPortValues] = useState(
    insightsCard.map(() => 0),
  );

  const clickCompanyInsight = (pathName) => {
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
          {checkRolePermission('superAdmin', authTokenData?.roles)
            ? 'Company & Contract Highlights'
            : 'Company Highlights'}
        </Typography>
        <Box sx={insightsCard_style.insightsWrapperSx}>
          {insightsCard.map((val, index) => (
            <Grid
              key={index}
              item
              xs={6}
              sx={insightsCard_style.card}
              onClick={() => clickCompanyInsight(val?.path)}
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

CompanyInsightsCard.propTypes = {
  data: PropTypes.array,
  classes: PropTypes.object,
  sx: PropTypes.object,
  className: PropTypes.string,
};
