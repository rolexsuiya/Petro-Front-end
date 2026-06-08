import { Box, Grid, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useDashboard } from '@petroleum/store/dashboard';
import 'odometer/themes/odometer-theme-default.css';
import PropTypes from 'prop-types';
import { useEffect, useRef, useState } from 'react';
import Odometer from 'react-odometerjs';
import { useNavigate } from 'react-router-dom';
import { FuelIcon } from '../../atoms/icons/iconSet4';
import { insightsCard_style } from './style';

export function PriceInsightsCard(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();
  const odometerRefs = useRef([]);

  // Store Data
  const { dashboardState } = useDashboard();

  // getInsightsData
  const insightsCard = [
    {
      icon: <FuelIcon />,
      title: 'Petrol',
      count: dashboardState?.priceData?.data?.petrolPrice ?? 0,
    },
    {
      icon: <FuelIcon />,
      title: 'SP',
      count: dashboardState?.priceData?.data?.speedPetrolPrice ?? 0,
    },
    {
      icon: <FuelIcon />,
      title: 'Diesel',
      count: dashboardState?.priceData?.data?.dieselPrice ?? 0,
    },
    {
      icon: <FuelIcon />,
      title: 'LPG',
      count: dashboardState?.priceData?.data?.lpgGasPrice ?? 0,
    },
    {
      icon: <FuelIcon />,
      title: 'CNG',
      count: dashboardState?.priceData?.data?.cngGasPrice ?? 0,
    },
    {
      icon: <FuelIcon />,
      title: 'Oil',
      count: dashboardState?.priceData?.data?.oilPrice ?? 0,
    },
  ];

  const [viewPortValues, setViewPortValues] = useState(
    insightsCard.map(() => 0),
  );

  const clickPriceInsight = () => {
    navigate(petroleumRoutes?.price);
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
      <Box sx={insightsCard_style.insightsWrapperSx}>
        {insightsCard.map(
          (val, index) =>
            val?.count > 0 && (
              <Grid
                key={index}
                item
                sx={insightsCard_style.card}
                // onClick={() => clickPriceInsight()}
              >
                <Grid container>
                  <Grid item xs={12}>
                    <Box key={[index]} sx={insightsCard_style.iconsWithTextSx}>
                      {val?.icon}
                      <Box>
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
                    </Box>
                  </Grid>
                </Grid>
              </Grid>
            ),
        )}
      </Box>
    )
  );
}

PriceInsightsCard.propTypes = {
  data: PropTypes.array,
  classes: PropTypes.object,
  sx: PropTypes.object,
  className: PropTypes.string,
};
