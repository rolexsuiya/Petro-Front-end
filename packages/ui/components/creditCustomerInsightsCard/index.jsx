import { petroleumRoutes } from '@petroleum/routes';
import { useDashboard } from '@petroleum/store/dashboard';
import 'odometer/themes/odometer-theme-default.css';
import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircleIcon,
  CreditCustomerIcon,
  RightArrowIcon,
  TrendingUpIcon
} from '../../atoms/icons/iconSet4';

import { Box, Grid, Typography } from '@mui/material';
import Odometer from 'react-odometerjs';
import { insightsCard_style } from './style';

export function CreditCustomerInsightsCard(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();
  const odometerRefs = useRef([]);

  // Store Data
  const { dashboardState } = useDashboard();

  // getInsightsData
  const insightsCard = [
    {
      icon: <CreditCustomerIcon />,
      title: 'Total Credit Customers',
      count: dashboardState?.creditCustomerCount ?? 0,
    },
  ];

  const [viewPortValues, setViewPortValues] = useState(
    insightsCard.map(() => 0),
  );

  const clickCreditCustomer = () => {
    navigate(petroleumRoutes.creditCustomer);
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
    <Box sx={insightsCard_style.cardSx}>
      <Typography sx={insightsCard_style.insightsTextSx}>
        Credit Customer Highlights
      </Typography>

      <Box sx={insightsCard_style.insightsWrapperSx}>
        {insightsCard.map((val, index) => (
          <Grid key={index} item xs={12} sx={insightsCard_style.card}>
            <Grid container>
              <Grid
                item
                xs={2}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {val?.icon}
              </Grid>
              <Grid item xs={10}>
                <Typography sx={insightsCard_style.membersTextSx}>
                  {val?.title}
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
                </Typography>
              </Grid>
            </Grid>
          </Grid>
        ))}
      </Box>

      <Grid container spacing={2} sx={{ padding: '8px 16px 16px 16px' }}>
        <Grid item xs={6}>
          <Box
            sx={{
              p: 2,
              bgcolor: '#F0FDF4',
              borderRadius: '12px',
              height: '100%',
            }}
          >
            <TrendingUpIcon />
            <Grid
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                textAlign: 'center',
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Active
              </Typography>
              <Typography
                variant="h6"
                sx={{ fontWeight: 600, color: '#059669', pl: 1 }}
              >
                {dashboardState?.activeCreditCustomerCount ?? 0}
              </Typography>
            </Grid>
          </Box>
        </Grid>

        <Grid item xs={6}>
          <Box
            sx={{
              p: 2,
              bgcolor: '#FEF2F2',
              borderRadius: '12px',
              height: '100%',
            }}
          >
            <AlertCircleIcon size={20} color="#DC2626" />
            <Grid
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                textAlign: 'center',
              }}
            >
              <Typography variant="body2" color="text.secondary">
                Overdue
              </Typography>
              <Typography
                variant="h6"
                sx={{ fontWeight: 600, color: '#DC2626', pl: 1 }}
              >
                {dashboardState?.overDueCreditCustomerCount ?? 0}
              </Typography>
            </Grid>
          </Box>
        </Grid>
      </Grid>

      <Box sx={{ display: 'flex', justifyContent: 'center', pb: 2 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            background: '#EBF6FF',
            borderRadius: '12px',
            padding: '4px 10px',
            mr: 1,
            cursor: 'pointer',
          }}
          onClick={() => clickCreditCustomer()}
        >
          <Typography sx={{ ...insightsCard_style.insightsTextSxx, pr: 0.5 }}>
            {dashboardState?.creditCustomerCount
              ? 'Click here to view detail'
              : 'Click here to add credit customer'}
          </Typography>

          <RightArrowIcon />
        </Box>
      </Box>
    </Box>
  );
}

CreditCustomerInsightsCard.propTypes = {
  data: PropTypes.array,
  classes: PropTypes.object,
  sx: PropTypes.object,
  className: PropTypes.string,
};
