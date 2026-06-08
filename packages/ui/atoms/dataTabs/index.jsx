/* eslint-disable react/jsx-key */
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import { Box, Typography } from '@mui/material';
import Tab from '@mui/material/Tab';
import PropTypes from 'prop-types';
import { Switch } from '../switch';
import { dataTabs_style } from './style';

export function DataTabs(props) {
  const {
    tabs = [],
    totalStyle = {},
    tabIndex = '',
    containerStyle = {},
    underTabSx,
    tabStyle = {},
    switchBtn,
    onStatusChange = () => {},
    setTabIndex = () => {},
    checked,
  } = props;

  const handleChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  return (
    <Box sx={{ ...dataTabs_style.tabContainerSx, ...containerStyle }}>
      <TabContext value={tabIndex}>
        <Box sx={{ ...dataTabs_style.totalSx, ...totalStyle }}>
          <TabList
            sx={{ ...dataTabs_style.underTab, ...underTabSx }}
            onChange={handleChange}
            aria-label="lab API tabs"
          >
            {tabs.length > 0 &&
              tabs?.map((tab, i) => {
                return (
                  <Tab
                    key={i}
                    data-testid={`tab${i}`}
                    id={tab.label ? tab.label : `tab${i}`}
                    sx={{ ...dataTabs_style.tabSx, ...tabStyle }}
                    label={tab.label}
                    value={tab.value}
                    icon={tab.count}
                    iconPosition="end"
                    data-active={tabIndex === tab.value ? true : false}
                  />
                );
              })}
          </TabList>
          {switchBtn && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: checked ? 'primary.dark' : 'secondary.main',
                borderRadius: '8px',
                px: 1,
                height: '40px',
              }}
            >
              <Typography sx={dataTabs_style.switchFont}>
                {' '}
                {checked ? 'Online' : 'Offline'}{' '}
              </Typography>
              <Switch
                id="status"
                checked={checked}
                onChange={(e) => onStatusChange(e?.target?.checked)}
                rootStyle={{
                  ...dataTabs_style.switchSx,
                  '& .MuiSwitch-thumb': {
                    backgroundColor: checked
                      ? 'primary.dark'
                      : 'secondary.main',
                  },
                }}
              />
            </Box>
          )}
        </Box>
      </TabContext>
    </Box>
  );
}

DataTabs.propTypes = {
  tabs: PropTypes.array,
  totalStyle: PropTypes.object,
  tabIndex: PropTypes.string,
  containerStyle: PropTypes.object,
  underTabSx: PropTypes.any,
  tabStyle: PropTypes.object,
};
