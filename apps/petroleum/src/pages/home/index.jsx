/* eslint-disable no-underscore-dangle */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-restricted-syntax */
/* eslint-disable prefer-const */
/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { Badge, Box, Grid, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useProfile } from '@petroleum/store';
import { useDashboard } from '@petroleum/store/dashboard';
import { useMaster } from '@petroleum/store/master';
import { useNotification } from '@petroleum/store/notification';
import { FilterIcon, InfoBanner, PumpEmptyState } from '@petroleum/ui/atoms';
import { BarChart, DoughnutChart } from '@petroleum/ui/atoms/chart';
import { DataTabs } from '@petroleum/ui/atoms/dataTabs';
import { RightArrowIcon } from '@petroleum/ui/atoms/icons/iconSet4';
import { LinearProgressBar } from '@petroleum/ui/atoms/linearProgressBar';
import {
  FilterDrawer,
  Layout,
  LocationBranchInsightsCard,
  SkeletonChart,
  UserInsightsCard,
} from '@petroleum/ui/components';
import { CompanyInsightsCard } from '@petroleum/ui/components/companyInsightsCard';
import { CreditCustomerInsightsCard } from '@petroleum/ui/components/creditCustomerInsightsCard';
import { EmptyState } from '@petroleum/ui/components/emptyState';
import { PriceInsightsCard } from '@petroleum/ui/components/priceInsightsCard';
import {
  checkRolePermission,
  localStorageKeys,
  numberToRupeeFormat,
  parseJwt,
} from '@petroleum/utils';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import {
  getEndOfMonth,
  getEndOfWeek,
  getEndOfYear,
  getStartOfMonth,
  getStartOfWeek,
  getStartOfYear,
} from '../../../../../packages/dayjs';
import { version } from '../../../package.json';
import { homeScreen_style } from './style';

export default function Home(props) {
  const { className = '', ...rest } = props;

  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const [tabIndex, setTabIndex] = useState('1');
  const [filterShow, setFilterShow] = useState(false);

  const [priceFilterShow, setPriceFilterShow] = useState(false);
  const [pumpFilterShow, setPumpFilterShow] = useState(false);
  const [fuelStockFilterShow, setFuelStockFilterShow] = useState(false);

  const { profileState, getProfileData } = useProfile();
  const { name } = profileState;

  const {
    getCreditCustomerCount,
    getCompanyContractCount,
    getLocationBranchCount,
    getUserCount,
    getPumpCount,
    dashboardState,
    getPriceDataByLocationId,
    getWorkingHourData,
    getCollectedAmountData,
    workingHourLoading,
    collectedAmountLoading,
    pumpLoading,
    updateWorkingHourFilterDashboardData,
    clearDummyWorkingHourFilterDashboardData,
    updateCollectedAmountFilterDashboardData,
    clearDummyCollectedAmountFilterDashboardData,
    updatePriceFilterDashboardData,
    clearDummyPriceFilterDashboardData,
    clearPriceFilterDashboardData,
    updatePumpFilterDashboardData,
    clearDummyPumpFilterDashboardData,
    updateFuelStockFilterDashboardData,
    clearDummyFuelStockFilterDashboardData,
    getFuelStockData,
  } = useDashboard();

  const {
    pumpData,
    workingHourData,
    collectedAmountData,
    priceData,
    fuelStockStatsData,
    workingHourFilter,
    collectedAmountFilter,
    priceFilter,
    fuelStockFilter,
    pumpFilter,
  } = dashboardState;

  const {
    getCompanyMasterData,
    getLocationMasterData,
    getBranchMasterData,
    getEmployeeMasterData,
    masterState,
    updateMasterState,
  } = useMaster();
  const {
    companyMasterData,
    locationMasterData,
    branchMasterData,
    employeeMasterData,
  } = masterState;

  const { getNotification } = useNotification();

  const durationData = [
    {
      value: 'thisWeek',
      label: 'This Week',
    },
    {
      value: 'lastWeek',
      label: 'Last Week',
    },
    {
      value: 'thisMonth',
      label: 'This Month',
    },
    {
      value: 'lastMonth',
      label: 'Last Month',
    },
    {
      value: 'thisYear',
      label: 'This Year',
    },
    {
      value: 'lastYear',
      label: 'Last Year',
    },
    {
      value: 'all',
      label: 'All',
    },
  ];

  const filters = checkRolePermission('superAdmin', authTokenData?.roles)
    ? [
        {
          name: 'Choose Duration',
          noDataFoundMessage: 'No time durations were found.',
          keyName: 'dummyFilterDurationId',
          data: durationData,
          filterData:
            tabIndex === '1'
              ? collectedAmountFilter?.dummyFilterDurationId
              : workingHourFilter?.dummyFilterDurationId,
        },
        {
          name: 'Choose Company',
          noDataFoundMessage: 'No companies were found.',
          keyName: 'dummyFilterCompanyId',
          data: companyMasterData,
          filterData:
            tabIndex === '1'
              ? collectedAmountFilter?.dummyFilterCompanyId
              : workingHourFilter?.dummyFilterCompanyId,
        },
        {
          name: 'Choose Location',
          noDataFoundMessage: 'No locations were found.',
          keyName: 'dummyFilterLocationId',
          data: locationMasterData,
          filterData:
            tabIndex === '1'
              ? collectedAmountFilter?.dummyFilterLocationId
              : workingHourFilter?.dummyFilterLocationId,
        },
        {
          name: 'Choose Branch',
          noDataFoundMessage: 'No branches were found.',
          keyName: 'dummyFilterBranchId',
          data: branchMasterData,
          filterData:
            tabIndex === '1'
              ? collectedAmountFilter?.dummyFilterBranchId
              : workingHourFilter?.dummyFilterBranchId,
        },
        {
          name: 'Choose Employee',
          noDataFoundMessage: 'No employees were found.',
          keyName: 'dummyFilterEmployeeId',
          data: employeeMasterData,
          filterData:
            tabIndex === '1'
              ? collectedAmountFilter?.dummyFilterEmployeeId
              : workingHourFilter?.dummyFilterEmployeeId,
        },
      ]
    : checkRolePermission('admin', authTokenData?.roles)
      ? [
          {
            name: 'Choose Duration',
            noDataFoundMessage: 'No time durations were found.',
            keyName: 'dummyFilterDurationId',
            data: durationData,
            filterData:
              tabIndex === '1'
                ? collectedAmountFilter?.dummyFilterDurationId
                : workingHourFilter?.dummyFilterDurationId,
          },
          {
            name: 'Choose Location',
            noDataFoundMessage: 'No locations were found.',
            keyName: 'dummyFilterLocationId',
            data: locationMasterData,
            filterData:
              tabIndex === '1'
                ? collectedAmountFilter?.dummyFilterLocationId
                : workingHourFilter?.dummyFilterLocationId,
          },
          {
            name: 'Choose Branch',
            noDataFoundMessage: 'No branches were found.',
            keyName: 'dummyFilterBranchId',
            data: branchMasterData,
            filterData:
              tabIndex === '1'
                ? collectedAmountFilter?.dummyFilterBranchId
                : workingHourFilter?.dummyFilterBranchId,
          },
          {
            name: 'Choose Employee',
            noDataFoundMessage: 'No employees were found.',
            keyName: 'dummyFilterEmployeeId',
            data: employeeMasterData,
            filterData:
              tabIndex === '1'
                ? collectedAmountFilter?.dummyFilterEmployeeId
                : workingHourFilter?.dummyFilterEmployeeId,
          },
        ]
      : checkRolePermission('locationManager', authTokenData?.roles)
        ? [
            {
              name: 'Choose Duration',
              noDataFoundMessage: 'No time durations were found.',
              keyName: 'dummyFilterDurationId',
              data: durationData,
              filterData:
                tabIndex === '1'
                  ? collectedAmountFilter?.dummyFilterDurationId
                  : workingHourFilter?.dummyFilterDurationId,
            },
            {
              name: 'Choose Branch',
              noDataFoundMessage: 'No branches were found.',
              keyName: 'dummyFilterBranchId',
              data: branchMasterData,
              filterData:
                tabIndex === '1'
                  ? collectedAmountFilter?.dummyFilterBranchId
                  : workingHourFilter?.dummyFilterBranchId,
            },
            {
              name: 'Choose Employee',
              noDataFoundMessage: 'No employees were found.',
              keyName: 'dummyFilterEmployeeId',
              data: employeeMasterData,
              filterData:
                tabIndex === '1'
                  ? collectedAmountFilter?.dummyFilterEmployeeId
                  : workingHourFilter?.dummyFilterEmployeeId,
            },
          ]
        : checkRolePermission('branchManager', authTokenData?.roles)
          ? [
              {
                name: 'Choose Duration',
                noDataFoundMessage: 'No time durations were found.',
                keyName: 'dummyFilterDurationId',
                data: durationData,
                filterData:
                  tabIndex === '1'
                    ? collectedAmountFilter?.dummyFilterDurationId
                    : workingHourFilter?.dummyFilterDurationId,
              },
              {
                name: 'Choose Employee',
                noDataFoundMessage: 'No employees were found.',
                keyName: 'dummyFilterEmployeeId',
                data: employeeMasterData,
                filterData:
                  tabIndex === '1'
                    ? collectedAmountFilter?.dummyFilterEmployeeId
                    : workingHourFilter?.dummyFilterEmployeeId,
              },
            ]
          : checkRolePermission('employee', authTokenData?.roles)
            ? [
                {
                  name: 'Choose Duration',
                  noDataFoundMessage: 'No time durations were found.',
                  keyName: 'dummyFilterDurationId',
                  data: durationData,
                  filterData:
                    tabIndex === '1'
                      ? collectedAmountFilter?.dummyFilterDurationId
                      : workingHourFilter?.dummyFilterDurationId,
                },
              ]
            : [];

  const priceFilters = checkRolePermission('superAdmin', authTokenData?.roles)
    ? [
        {
          name: 'Choose Company',
          noDataFoundMessage: 'No companies were found.',
          keyName: 'dummyFilterCompanyId',
          data: companyMasterData,
          filterData: priceFilter?.dummyFilterCompanyId,
        },
        {
          name: 'Choose Location',
          noDataFoundMessage: 'No locations were found.',
          keyName: 'dummyFilterLocationId',
          data: locationMasterData,
          filterData: priceFilter?.dummyFilterLocationId,
        },
      ]
    : checkRolePermission('admin', authTokenData?.roles)
      ? [
          {
            name: 'Choose Location',
            noDataFoundMessage: 'No locations were found.',
            keyName: 'dummyFilterLocationId',
            data: locationMasterData,
            filterData: priceFilter?.dummyFilterLocationId,
          },
        ]
      : [];

  const pumpFilters = checkRolePermission('superAdmin', authTokenData?.roles)
    ? [
        {
          name: 'Choose Company',
          noDataFoundMessage: 'No companies were found.',
          keyName: 'dummyFilterCompanyId',
          data: companyMasterData,
          filterData: pumpFilter?.dummyFilterCompanyId,
        },
        {
          name: 'Choose Location',
          noDataFoundMessage: 'No locations were found.',
          keyName: 'dummyFilterLocationId',
          data: locationMasterData,
          filterData: pumpFilter?.dummyFilterLocationId,
        },
        {
          name: 'Choose Branch',
          noDataFoundMessage: 'No branches were found.',
          keyName: 'dummyFilterBranchId',
          data: branchMasterData,
          filterData: pumpFilter?.dummyFilterBranchId,
        },
      ]
    : checkRolePermission('admin', authTokenData?.roles)
      ? [
          {
            name: 'Choose Location',
            noDataFoundMessage: 'No locations were found.',
            keyName: 'dummyFilterLocationId',
            data: locationMasterData,
            filterData: pumpFilter?.dummyFilterLocationId,
          },
          {
            name: 'Choose Branch',
            noDataFoundMessage: 'No branches were found.',
            keyName: 'dummyFilterBranchId',
            data: branchMasterData,
            filterData: pumpFilter?.dummyFilterBranchId,
          },
        ]
      : checkRolePermission('locationManager', authTokenData?.roles)
        ? [
            {
              name: 'Choose Branch',
              noDataFoundMessage: 'No branches were found.',
              keyName: 'dummyFilterBranchId',
              data: branchMasterData,
              filterData: pumpFilter?.dummyFilterBranchId,
            },
          ]
        : [];

  const fuelStockFilters = checkRolePermission(
    'superAdmin',
    authTokenData?.roles,
  )
    ? [
        {
          name: 'Choose Company',
          noDataFoundMessage: 'No companies were found.',
          keyName: 'dummyFilterCompanyId',
          data: companyMasterData,
          filterData: fuelStockFilter?.dummyFilterCompanyId,
        },
        {
          name: 'Choose Location',
          noDataFoundMessage: 'No locations were found.',
          keyName: 'dummyFilterLocationId',
          data: locationMasterData,
          filterData: fuelStockFilter?.dummyFilterLocationId,
        },
        {
          name: 'Choose Branch',
          noDataFoundMessage: 'No branches were found.',
          keyName: 'dummyFilterBranchId',
          data: branchMasterData,
          filterData: fuelStockFilter?.dummyFilterBranchId,
        },
      ]
    : checkRolePermission('admin', authTokenData?.roles)
      ? [
          {
            name: 'Choose Location',
            noDataFoundMessage: 'No locations were found.',
            keyName: 'dummyFilterLocationId',
            data: locationMasterData,
            filterData: fuelStockFilter?.dummyFilterLocationId,
          },
          {
            name: 'Choose Branch',
            noDataFoundMessage: 'No branches were found.',
            keyName: 'dummyFilterBranchId',
            data: branchMasterData,
            filterData: fuelStockFilter?.dummyFilterBranchId,
          },
        ]
      : checkRolePermission('locationManager', authTokenData?.roles)
        ? [
            {
              name: 'Choose Branch',
              noDataFoundMessage: 'No branches were found.',
              keyName: 'dummyFilterBranchId',
              data: branchMasterData,
              filterData: fuelStockFilter?.dummyFilterBranchId,
            },
          ]
        : [];

  const onPumpPageClick = () => {
    navigate(petroleumRoutes?.pump);
  };

  const onPricePageClick = () => {
    navigate(petroleumRoutes?.price);
  };

  const onFuelStockPageClick = () => {
    navigate(petroleumRoutes?.fuelStock);
  };

  const onAttendancePageClick = () => {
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
  };

  const setTabIndexFnc = async (tabIndex) => {
    setTabIndex(tabIndex);
    if (tabIndex === '1') {
      const payloadData = {
        companyId: checkRolePermission('superAdmin', authTokenData?.roles)
          ? ''
          : (authTokenData?.companyId ?? ''),
        locationId: checkRolePermission(
          'superAdmin_admin',
          authTokenData?.roles,
        )
          ? ''
          : (authTokenData?.locationId ?? ''),
        branchId: checkRolePermission(
          'superAdmin_admin_locationManager',
          authTokenData?.roles,
        )
          ? ''
          : (authTokenData?.branchId ?? ''),
        employeeId: checkRolePermission('employee', authTokenData?.roles)
          ? authTokenData?.userProfileId
          : '',
        duration: 'thisWeek',
        fromDate: getStartOfWeek(),
        toDate: getEndOfWeek(),
      };
      // GET EMPLOYEE AMOUNT
      await getCollectedAmountData(payloadData);
    } else if (tabIndex === '2') {
      const payloadData = {
        companyId: checkRolePermission('superAdmin', authTokenData?.roles)
          ? ''
          : (authTokenData?.companyId ?? ''),
        locationId: checkRolePermission(
          'superAdmin_admin',
          authTokenData?.roles,
        )
          ? ''
          : (authTokenData?.locationId ?? ''),
        branchId: checkRolePermission(
          'superAdmin_admin_locationManager',
          authTokenData?.roles,
        )
          ? ''
          : (authTokenData?.branchId ?? ''),
        employeeId: checkRolePermission('employee', authTokenData?.roles)
          ? authTokenData?.userProfileId
          : '',
        duration: 'thisWeek',
        fromDate: getStartOfWeek(),
        toDate: getEndOfWeek(),
      };

      // GET EMPLOYEE HOURS
      await getWorkingHourData(payloadData);
    }
  };

  // WORKING HOURS & COLLECTED AMOUNT - FILTER - HANDLE CLICK FUNCTION
  const handleClickFunction = async (type, value) => {
    if (tabIndex === '1') {
      if (type === 'dummyFilterCompanyId' && value) {
        collectedAmountFilter?.dummyFilterLocationId &&
          updateCollectedAmountFilterDashboardData('dummyFilterLocationId', '');
        collectedAmountFilter?.dummyFilterBranchId &&
          updateCollectedAmountFilterDashboardData('dummyFilterBranchId', '');
        collectedAmountFilter?.dummyFilterEmployeeId &&
          updateCollectedAmountFilterDashboardData('dummyFilterEmployeeId', '');

        locationMasterData && updateMasterState('locationMasterData', []);
        branchMasterData && updateMasterState('branchMasterData', []);
        employeeMasterData && updateMasterState('employeeMasterData', []);
        await getLocationMasterData(value);
      } else if (type === 'dummyFilterLocationId' && value) {
        collectedAmountFilter?.dummyFilterBranchId &&
          updateCollectedAmountFilterDashboardData('dummyFilterBranchId', '');
        collectedAmountFilter?.dummyFilterEmployeeId &&
          updateCollectedAmountFilterDashboardData('dummyFilterEmployeeId', '');

        branchMasterData && updateMasterState('branchMasterData', []);
        employeeMasterData && updateMasterState('employeeMasterData', []);
        await getBranchMasterData(
          collectedAmountFilter?.dummyFilterCompanyId,
          value,
        );
      } else if (type === 'dummyFilterBranchId' && value) {
        collectedAmountFilter?.dummyFilterEmployeeId &&
          updateCollectedAmountFilterDashboardData('dummyFilterEmployeeId', '');

        employeeMasterData && updateMasterState('employeeMasterData', []);
        await getEmployeeMasterData(value);
      } else if (type === 'dummyFilterDurationId') {
        if (value === 'thisWeek') {
          updateCollectedAmountFilterDashboardData(
            'dummyFilterFromDate',
            getStartOfWeek(),
          );
          updateCollectedAmountFilterDashboardData(
            'dummyFilterToDate',
            getEndOfWeek(),
          );
        } else if (value === 'thisMonth') {
          updateCollectedAmountFilterDashboardData(
            'dummyFilterFromDate',
            getStartOfMonth(),
          );
          updateCollectedAmountFilterDashboardData(
            'dummyFilterToDate',
            getEndOfMonth(),
          );
        } else if (value === 'lastWeek') {
          updateCollectedAmountFilterDashboardData(
            'dummyFilterFromDate',
            getStartOfWeek('last'),
          );
          updateCollectedAmountFilterDashboardData(
            'dummyFilterToDate',
            getEndOfWeek('last'),
          );
        } else if (value === 'lastMonth') {
          updateCollectedAmountFilterDashboardData(
            'dummyFilterFromDate',
            getStartOfMonth('last'),
          );
          updateCollectedAmountFilterDashboardData(
            'dummyFilterToDate',
            getEndOfMonth('last'),
          );
        } else if (value === 'thisYear') {
          updateCollectedAmountFilterDashboardData(
            'dummyFilterFromDate',
            getStartOfYear(),
          );
          updateCollectedAmountFilterDashboardData(
            'dummyFilterToDate',
            getEndOfYear(),
          );
        } else if (value === 'lastYear') {
          updateCollectedAmountFilterDashboardData(
            'dummyFilterFromDate',
            getStartOfYear('last'),
          );
          updateCollectedAmountFilterDashboardData(
            'dummyFilterToDate',
            getEndOfYear('last'),
          );
        } else {
          updateCollectedAmountFilterDashboardData('dummyFilterFromDate', '');
          updateCollectedAmountFilterDashboardData('dummyFilterToDate', '');
        }
      }

      updateCollectedAmountFilterDashboardData(type, value);
    } else if (tabIndex === '2') {
      if (type === 'dummyFilterCompanyId' && value) {
        workingHourFilter?.dummyFilterLocationId &&
          updateWorkingHourFilterDashboardData('dummyFilterLocationId', '');

        workingHourFilter?.dummyFilterBranchId &&
          updateWorkingHourFilterDashboardData('dummyFilterBranchId', '');

        workingHourFilter?.dummyFilterEmployeeId &&
          updateWorkingHourFilterDashboardData('dummyFilterEmployeeId', '');

        locationMasterData && updateMasterState('locationMasterData', []);
        branchMasterData && updateMasterState('branchMasterData', []);
        employeeMasterData && updateMasterState('employeeMasterData', []);
        await getLocationMasterData(value);
      } else if (type === 'dummyFilterLocationId' && value) {
        workingHourFilter?.dummyFilterBranchId &&
          updateWorkingHourFilterDashboardData('dummyFilterBranchId', '');

        workingHourFilter?.dummyFilterEmployeeId &&
          updateWorkingHourFilterDashboardData('dummyFilterEmployeeId', '');

        branchMasterData && updateMasterState('branchMasterData', []);
        employeeMasterData && updateMasterState('employeeMasterData', []);
        await getBranchMasterData(
          workingHourFilter?.dummyFilterCompanyId,
          value,
        );
      } else if (type === 'dummyFilterBranchId' && value) {
        workingHourFilter?.dummyFilterEmployeeId &&
          updateWorkingHourFilterDashboardData('dummyFilterEmployeeId', '');

        employeeMasterData && updateMasterState('employeeMasterData', []);
        await getEmployeeMasterData(value);
      } else if (type === 'dummyFilterDurationId') {
        if (value === 'thisWeek') {
          updateWorkingHourFilterDashboardData(
            'dummyFilterFromDate',
            getStartOfWeek(),
          );

          updateWorkingHourFilterDashboardData(
            'dummyFilterToDate',
            getEndOfWeek(),
          );
        } else if (value === 'thisMonth') {
          updateWorkingHourFilterDashboardData(
            'dummyFilterFromDate',
            getStartOfMonth(),
          );

          updateWorkingHourFilterDashboardData(
            'dummyFilterToDate',
            getEndOfMonth(),
          );
        } else if (value === 'lastWeek') {
          updateWorkingHourFilterDashboardData(
            'dummyFilterFromDate',
            getStartOfWeek('last'),
          );

          updateWorkingHourFilterDashboardData(
            'dummyFilterToDate',
            getEndOfWeek('last'),
          );
        } else if (value === 'lastMonth') {
          updateWorkingHourFilterDashboardData(
            'dummyFilterFromDate',
            getStartOfMonth('last'),
          );

          updateWorkingHourFilterDashboardData(
            'dummyFilterToDate',
            getEndOfMonth('last'),
          );
        } else if (value === 'thisYear') {
          updateWorkingHourFilterDashboardData(
            'dummyFilterFromDate',
            getStartOfYear(),
          );

          updateWorkingHourFilterDashboardData(
            'dummyFilterToDate',
            getEndOfYear(),
          );
        } else if (value === 'lastYear') {
          updateWorkingHourFilterDashboardData(
            'dummyFilterFromDate',
            getStartOfYear('last'),
          );

          updateWorkingHourFilterDashboardData(
            'dummyFilterToDate',
            getEndOfYear('last'),
          );
        } else {
          updateWorkingHourFilterDashboardData('dummyFilterFromDate', '');

          updateWorkingHourFilterDashboardData('dummyFilterToDate', '');
        }
      }

      updateWorkingHourFilterDashboardData(type, value);
    }
  };

  // PRICE - FILTER - HANDLE CLICK FUNCTION
  const handlePriceClickFunction = async (type, value) => {
    if (type === 'dummyFilterCompanyId' && value) {
      priceFilter?.dummyFilterLocationId &&
        updatePriceFilterDashboardData('dummyFilterLocationId', '');

      locationMasterData && updateMasterState('locationMasterData', []);
      await getLocationMasterData(value);
    }

    updatePriceFilterDashboardData(type, value);
  };

  // PUMP - FILTER - HANDLE CLICK FUNCTION
  const handlePumpClickFunction = async (type, value) => {
    if (type === 'dummyFilterCompanyId' && value) {
      pumpFilter?.dummyFilterLocationId &&
        updatePumpFilterDashboardData('dummyFilterLocationId', '');

      pumpFilter?.dummyFilterBranchId &&
        updatePumpFilterDashboardData('dummyFilterBranchId', '');

      locationMasterData && updateMasterState('locationMasterData', []);
      branchMasterData && updateMasterState('branchMasterData', []);
      await getLocationMasterData(value);
    } else if (type === 'dummyFilterLocationId' && value) {
      pumpFilter?.dummyFilterBranchId &&
        updatePumpFilterDashboardData('dummyFilterBranchId', '');

      branchMasterData && updateMasterState('branchMasterData', []);
      await getBranchMasterData(pumpFilter?.dummyFilterCompanyId, value);
    }

    updatePumpFilterDashboardData(type, value);
  };

  // FUEL STOCK - FILTER - HANDLE CLICK FUNCTION
  const handleFuelStockClickFunction = async (type, value) => {
    if (type === 'dummyFilterCompanyId' && value) {
      fuelStockFilter?.dummyFilterLocationId &&
        updateFuelStockFilterDashboardData('dummyFilterLocationId', '');

      fuelStockFilter?.dummyFilterBranchId &&
        updateFuelStockFilterDashboardData('dummyFilterBranchId', '');

      locationMasterData && updateMasterState('locationMasterData', []);
      branchMasterData && updateMasterState('branchMasterData', []);
      await getLocationMasterData(value);
    } else if (type === 'dummyFilterLocationId' && value) {
      fuelStockFilter?.dummyFilterBranchId &&
        updateFuelStockFilterDashboardData('dummyFilterBranchId', '');

      branchMasterData && updateMasterState('branchMasterData', []);
      await getBranchMasterData(fuelStockFilter?.dummyFilterCompanyId, value);
    }

    updateFuelStockFilterDashboardData(type, value);
  };

  // WORKING HOURS & COLLECTED AMOUNT - FILTER - CLEAR DATA & RESET DATA FUCTION
  const clearFilterDataFns = async (type) => {
    setFilterShow(false);
    if (type === 'reset') {
      if (tabIndex === '1') {
        const payloadData = {
          companyId: checkRolePermission('superAdmin', authTokenData?.roles)
            ? ''
            : (authTokenData?.companyId ?? ''),
          locationId: checkRolePermission(
            'superAdmin_admin',
            authTokenData?.roles,
          )
            ? ''
            : (authTokenData?.locationId ?? ''),
          branchId: checkRolePermission(
            'superAdmin_admin_locationManager',
            authTokenData?.roles,
          )
            ? ''
            : (authTokenData?.branchId ?? ''),
          employeeId: checkRolePermission('employee', authTokenData?.roles)
            ? authTokenData?.userProfileId
            : '',
          duration: 'thisWeek',
          fromDate: getStartOfWeek(),
          toDate: getEndOfWeek(),
        };

        await getCollectedAmountData(payloadData);
      } else if (tabIndex === '2') {
        const payloadData = {
          companyId: checkRolePermission('superAdmin', authTokenData?.roles)
            ? ''
            : (authTokenData?.companyId ?? ''),
          locationId: checkRolePermission(
            'superAdmin_admin',
            authTokenData?.roles,
          )
            ? ''
            : (authTokenData?.locationId ?? ''),
          branchId: checkRolePermission(
            'superAdmin_admin_locationManager',
            authTokenData?.roles,
          )
            ? ''
            : (authTokenData?.branchId ?? ''),
          employeeId: checkRolePermission('employee', authTokenData?.roles)
            ? authTokenData?.userProfileId
            : '',
          duration: 'thisWeek',
          fromDate: getStartOfWeek(),
          toDate: getEndOfWeek(),
        };

        await getWorkingHourData(payloadData);
      }
    } else {
      if (tabIndex === '1') {
        clearDummyCollectedAmountFilterDashboardData();
      } else if (tabIndex === '2') {
        clearDummyWorkingHourFilterDashboardData();
      }
    }
  };

  // PRICE - FILTER - CLEAR DATA & RESET DATA FUCTION
  const clearPriceFilterDataFns = async (type) => {
    setPriceFilterShow(false);
    if (type === 'reset') {
      clearPriceFilterDashboardData();
    } else {
      clearDummyPriceFilterDashboardData();
    }
  };

  // PUMP - FILTER - CLEAR DATA & RESET DATA FUCTION
  const clearPumpFilterDataFns = async (type) => {
    setPumpFilterShow(false);
    if (type === 'reset') {
      const payloadData = {
        companyId: checkRolePermission('superAdmin', authTokenData?.roles)
          ? ''
          : (authTokenData?.companyId ?? ''),
        locationId: checkRolePermission(
          'superAdmin_admin',
          authTokenData?.roles,
        )
          ? ''
          : (authTokenData?.locationId ?? ''),
        branchId: checkRolePermission(
          'superAdmin_admin_locationManager',
          authTokenData?.roles,
        )
          ? ''
          : (authTokenData?.branchId ?? ''),
      };

      await getPumpCount(payloadData);
    } else {
      clearDummyPumpFilterDashboardData();
    }
  };

  // FUEL STOCK - FILTER - CLEAR DATA & RESET DATA FUCTION
  const clearFuelStockFilterDataFns = async (type) => {
    setFuelStockFilterShow(false);
    if (type === 'reset') {
      const payloadData = {
        companyId: checkRolePermission('superAdmin', authTokenData?.roles)
          ? ''
          : (authTokenData?.companyId ?? ''),
        locationId: checkRolePermission(
          'superAdmin_admin',
          authTokenData?.roles,
        )
          ? ''
          : (authTokenData?.locationId ?? ''),
        branchId: checkRolePermission(
          'superAdmin_admin_locationManager',
          authTokenData?.roles,
        )
          ? ''
          : (authTokenData?.branchId ?? ''),
      };

      await getFuelStockData(payloadData);
    } else {
      clearDummyFuelStockFilterDashboardData();
    }
  };

  // WORKING HOURS & COLLECTED AMOUNT - FILTER - APPLY FILTER FUCTION
  const onApplyFilter = async () => {
    setFilterShow(false);
    if (tabIndex === '1') {
      const payloadData = {
        companyId: checkRolePermission('superAdmin', authTokenData?.roles)
          ? collectedAmountFilter?.dummyFilterCompanyId
            ? collectedAmountFilter?.dummyFilterCompanyId
            : ''
          : (authTokenData?.companyId ?? ''),
        locationId: checkRolePermission(
          'superAdmin_admin',
          authTokenData?.roles,
        )
          ? collectedAmountFilter?.dummyFilterLocationId
            ? collectedAmountFilter?.dummyFilterLocationId
            : ''
          : (authTokenData?.locationId ?? ''),
        branchId: checkRolePermission(
          'superAdmin_admin_locationManager',
          authTokenData?.roles,
        )
          ? collectedAmountFilter?.dummyFilterBranchId
            ? collectedAmountFilter?.dummyFilterBranchId
            : ''
          : (authTokenData?.branchId ?? ''),
        employeeId: checkRolePermission(
          'superAdmin_admin_locationManager_branchManager',
          authTokenData?.roles,
        )
          ? collectedAmountFilter?.dummyFilterEmployeeId
            ? collectedAmountFilter?.dummyFilterEmployeeId
            : ''
          : (authTokenData?.userProfileId ?? ''),

        duration: collectedAmountFilter?.dummyFilterDurationId ?? 'thisWeek',
        fromDate:
          collectedAmountFilter?.dummyFilterFromDate ?? getStartOfWeek(),
        toDate: collectedAmountFilter?.dummyFilterToDate ?? getEndOfWeek(),
      };

      await getCollectedAmountData(payloadData);
    } else if (tabIndex === '2') {
      const payloadData = {
        companyId: checkRolePermission('superAdmin', authTokenData?.roles)
          ? workingHourFilter?.dummyFilterCompanyId
            ? workingHourFilter?.dummyFilterCompanyId
            : ''
          : (authTokenData?.companyId ?? ''),
        locationId: checkRolePermission(
          'superAdmin_admin',
          authTokenData?.roles,
        )
          ? workingHourFilter?.dummyFilterLocationId
            ? workingHourFilter?.dummyFilterLocationId
            : ''
          : (authTokenData?.locationId ?? ''),
        branchId: checkRolePermission(
          'superAdmin_admin_locationManager',
          authTokenData?.roles,
        )
          ? workingHourFilter?.dummyFilterBranchId
            ? workingHourFilter?.dummyFilterBranchId
            : ''
          : (authTokenData?.branchId ?? ''),
        employeeId: checkRolePermission(
          'superAdmin_admin_locationManager_branchManager',
          authTokenData?.roles,
        )
          ? workingHourFilter?.dummyFilterEmployeeId
            ? workingHourFilter?.dummyFilterEmployeeId
            : ''
          : (authTokenData?.userProfileId ?? ''),

        duration: workingHourFilter?.dummyFilterDurationId ?? 'thisWeek',
        fromDate: workingHourFilter?.dummyFilterFromDate ?? getStartOfWeek(),
        toDate: workingHourFilter?.dummyFilterToDate ?? getEndOfWeek(),
      };

      await getWorkingHourData(payloadData);
    }
  };

  // PRICE - FILTER - APPLY FILTER FUCTION
  const onApplyPriceFilter = async () => {
    if (priceFilter?.dummyFilterLocationId) {
      setPriceFilterShow(false);
      await getPriceDataByLocationId(priceFilter?.dummyFilterLocationId);
    } else {
      toast.error('Select a location to view price details!');
    }
  };

  // PUMP - FILTER - APPLY FILTER FUCTION
  const onApplyPumpFilter = async () => {
    setPumpFilterShow(false);

    const payloadData = {
      companyId: checkRolePermission('superAdmin', authTokenData?.roles)
        ? pumpFilter?.dummyFilterCompanyId
          ? pumpFilter?.dummyFilterCompanyId
          : ''
        : (authTokenData?.companyId ?? ''),
      locationId: checkRolePermission('superAdmin_admin', authTokenData?.roles)
        ? pumpFilter?.dummyFilterLocationId
          ? pumpFilter?.dummyFilterLocationId
          : ''
        : (authTokenData?.locationId ?? ''),
      branchId: checkRolePermission(
        'superAdmin_admin_locationManager',
        authTokenData?.roles,
      )
        ? pumpFilter?.dummyFilterBranchId
          ? pumpFilter?.dummyFilterBranchId
          : ''
        : (authTokenData?.branchId ?? ''),
    };

    await getPumpCount(payloadData);
  };

  // FUEL STOCK - FILTER - APPLY FILTER FUCTION
  const onApplyFuelStockFilter = async () => {
    setFuelStockFilterShow(false);

    const payloadData = {
      companyId: checkRolePermission('superAdmin', authTokenData?.roles)
        ? fuelStockFilter?.dummyFilterCompanyId
          ? fuelStockFilter?.dummyFilterCompanyId
          : ''
        : (authTokenData?.companyId ?? ''),
      locationId: checkRolePermission('superAdmin_admin', authTokenData?.roles)
        ? fuelStockFilter?.dummyFilterLocationId
          ? fuelStockFilter?.dummyFilterLocationId
          : ''
        : (authTokenData?.locationId ?? ''),
      branchId: checkRolePermission(
        'superAdmin_admin_locationManager',
        authTokenData?.roles,
      )
        ? fuelStockFilter?.dummyFilterBranchId
          ? fuelStockFilter?.dummyFilterBranchId
          : ''
        : (authTokenData?.branchId ?? ''),
    };

    await getFuelStockData(payloadData);
  };

  // WORKING HOURS & COLLECTED AMOUNT - FILTER - DRAWER OPEN
  const handleHourAmountDrawerOpen = async () => {
    if (tabIndex === '1') {
      if (checkRolePermission('superAdmin', authTokenData?.roles)) {
        // GET COMPANY MASTER DATA
        await getCompanyMasterData();

        // SET DATA FROM filterCompanyId TO dummyFilterCompanyId
        updateCollectedAmountFilterDashboardData(
          'dummyFilterCompanyId',
          collectedAmountFilter?.filterCompanyId,
        );

        // CALL getLocationMasterData IF filterCompanyId EXISTING
        collectedAmountFilter?.filterCompanyId
          ? await getLocationMasterData(collectedAmountFilter?.filterCompanyId)
          : // ELSE INITIALSE THE locationMasterData DATA
            updateMasterState('locationMasterData', []);

        // SET DATA FROM filterLocationId TO dummyFilterLocationId
        updateCollectedAmountFilterDashboardData(
          'dummyFilterLocationId',
          collectedAmountFilter?.filterLocationId,
        );

        // CALL getBranchMasterData IF filterCompanyId & filterLocationId EXISTING
        collectedAmountFilter?.filterCompanyId &&
        collectedAmountFilter?.filterLocationId
          ? await getBranchMasterData(
              collectedAmountFilter?.filterCompanyId,
              collectedAmountFilter?.filterLocationId,
            )
          : // ELSE INITIALSE THE branchMasterData DATA
            updateMasterState('branchMasterData', []);

        // SET DATA FROM filterBranchId TO dummyFilterBranchId
        updateCollectedAmountFilterDashboardData(
          'dummyFilterBranchId',
          collectedAmountFilter?.filterBranchId,
        );

        // CALL getEmployeeMasterData IF filterBranchId EXISTING
        collectedAmountFilter?.filterBranchId
          ? await getEmployeeMasterData(collectedAmountFilter?.filterBranchId)
          : // ELSE INITIALSE THE employeeMasterData DATA
            updateMasterState('employeeMasterData', []);

        // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
        updateCollectedAmountFilterDashboardData(
          'dummyFilterEmployeeId',
          collectedAmountFilter?.filterEmployeeId,
        );
      } else if (checkRolePermission('admin', authTokenData?.roles)) {
        // CALL getLocationMasterData
        await getLocationMasterData(authTokenData?.companyId);
        // SET DATA FROM filterLocationId TO dummyFilterLocationId
        updateCollectedAmountFilterDashboardData(
          'dummyFilterLocationId',
          collectedAmountFilter?.filterLocationId,
        );
        // CALL getBranchMasterData IF filterLocationId EXISTING
        authTokenData?.companyId && collectedAmountFilter?.filterLocationId
          ? await getBranchMasterData(
              authTokenData?.companyId,
              collectedAmountFilter?.filterLocationId,
            )
          : // ELSE INITIALSE THEbranchMasterData DATA
            updateMasterState('branchMasterData', []);

        // SET DATA FROM filterBranchId TO dummyFilterBranchId
        updateCollectedAmountFilterDashboardData(
          'dummyFilterBranchId',
          collectedAmountFilter?.filterBranchId,
        );

        // CALL getEmployeeMasterData IF filterBranchId EXISTING
        collectedAmountFilter?.filterBranchId
          ? await getEmployeeMasterData(collectedAmountFilter?.filterBranchId)
          : // ELSE INITIALSE THE employeeMasterData DATA
            updateMasterState('employeeMasterData', []);

        // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
        updateCollectedAmountFilterDashboardData(
          'dummyFilterEmployeeId',
          collectedAmountFilter?.filterEmployeeId,
        );
      } else if (checkRolePermission('locationManager', authTokenData?.roles)) {
        // CALL getBranchMasterData
        await getBranchMasterData(
          authTokenData?.companyId,
          authTokenData?.locationId,
        );
        // SET DATA FROM filterBranchId TO dummyFilterBranchId
        updateCollectedAmountFilterDashboardData(
          'dummyFilterBranchId',
          collectedAmountFilter?.filterBranchId,
        );

        // CALL getEmployeeMasterData IF filterBranchId EXISTING
        collectedAmountFilter?.filterBranchId
          ? await getEmployeeMasterData(collectedAmountFilter?.filterBranchId)
          : // ELSE INITIALSE THE employeeMasterData DATA
            updateMasterState('employeeMasterData', []);

        // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
        updateCollectedAmountFilterDashboardData(
          'dummyFilterEmployeeId',
          collectedAmountFilter?.filterEmployeeId,
        );
      } else if (checkRolePermission('branchManager', authTokenData?.roles)) {
        // CALL getEmployeeMasterData

        await getEmployeeMasterData(authTokenData?.branchId);

        // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
        updateCollectedAmountFilterDashboardData(
          'dummyFilterEmployeeId',
          collectedAmountFilter?.filterEmployeeId,
        );
      }
      // SET DATA FROM filterDurationId TO dummyFilterDurationId
      updateCollectedAmountFilterDashboardData(
        'dummyFilterDurationId',
        collectedAmountFilter?.filterDurationId ?? 'thisWeek',
      );
      // SET DATA FROM filterFromDate TO dummyFilterFromDate
      updateCollectedAmountFilterDashboardData(
        'dummyFilterFromDate',
        collectedAmountFilter?.filterFromDate,
      );
      // SET DATA FROM filterToDate TO dummyFilterToDate
      updateCollectedAmountFilterDashboardData(
        'dummyFilterToDate',
        collectedAmountFilter?.filterToDate,
      );
    } else if (tabIndex === '2') {
      if (checkRolePermission('superAdmin', authTokenData?.roles)) {
        // GET COMPANY MASTER DATA
        await getCompanyMasterData();

        // SET DATA FROM filterCompanyId TO dummyFilterCompanyId
        updateWorkingHourFilterDashboardData(
          'dummyFilterCompanyId',
          workingHourFilter?.filterCompanyId,
        );

        // CALL getLocationMasterData IF filterCompanyId EXISTING
        workingHourFilter?.filterCompanyId
          ? await getLocationMasterData(workingHourFilter?.filterCompanyId)
          : // ELSE INITIALSE THE locationMasterData DATA
            updateMasterState('locationMasterData', []);

        // SET DATA FROM filterLocationId TO dummyFilterLocationId
        updateWorkingHourFilterDashboardData(
          'dummyFilterLocationId',
          workingHourFilter?.filterLocationId,
        );

        // CALL getBranchMasterData IF filterCompanyId & filterLocationId EXISTING
        workingHourFilter?.filterCompanyId &&
        workingHourFilter?.filterLocationId
          ? await getBranchMasterData(
              workingHourFilter?.filterCompanyId,
              workingHourFilter?.filterLocationId,
            )
          : // ELSE INITIALSE THE branchMasterData DATA
            updateMasterState('branchMasterData', []);

        // SET DATA FROM filterBranchId TO dummyFilterBranchId
        updateWorkingHourFilterDashboardData(
          'dummyFilterBranchId',
          workingHourFilter?.filterBranchId,
        );

        // CALL getEmployeeMasterData IF filterBranchId EXISTING
        workingHourFilter?.filterBranchId
          ? await getEmployeeMasterData(workingHourFilter?.filterBranchId)
          : // ELSE INITIALSE THE employeeMasterData DATA
            updateMasterState('employeeMasterData', []);

        // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
        updateWorkingHourFilterDashboardData(
          'dummyFilterEmployeeId',
          workingHourFilter?.filterEmployeeId,
        );
      } else if (checkRolePermission('admin', authTokenData?.roles)) {
        // CALL getLocationMasterData
        await getLocationMasterData(authTokenData?.companyId);
        // SET DATA FROM filterLocationId TO dummyFilterLocationId
        updateWorkingHourFilterDashboardData(
          'dummyFilterLocationId',
          workingHourFilter?.filterLocationId,
        );

        // CALL getBranchMasterData IF filterLocationId EXISTING
        authTokenData?.companyId && workingHourFilter?.filterLocationId
          ? await getBranchMasterData(
              authTokenData?.companyId,
              workingHourFilter?.filterLocationId,
            )
          : // ELSE INITIALSE THEbranchMasterData DATA
            updateMasterState('branchMasterData', []);

        // SET DATA FROM filterBranchId TO dummyFilterBranchId
        updateWorkingHourFilterDashboardData(
          'dummyFilterBranchId',
          workingHourFilter?.filterBranchId,
        );

        // CALL getEmployeeMasterData IF filterBranchId EXISTING
        workingHourFilter?.filterBranchId
          ? await getEmployeeMasterData(workingHourFilter?.filterBranchId)
          : // ELSE INITIALSE THE employeeMasterData DATA
            updateMasterState('employeeMasterData', []);

        // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
        updateWorkingHourFilterDashboardData(
          'dummyFilterEmployeeId',
          workingHourFilter?.filterEmployeeId,
        );
      } else if (checkRolePermission('locationManager', authTokenData?.roles)) {
        // CALL getBranchMasterData
        await getBranchMasterData(
          authTokenData?.companyId,
          authTokenData?.locationId,
        );
        // SET DATA FROM filterBranchId TO dummyFilterBranchId
        updateWorkingHourFilterDashboardData(
          'dummyFilterBranchId',
          workingHourFilter?.filterBranchId,
        );

        // CALL getEmployeeMasterData IF filterBranchId EXISTING
        workingHourFilter?.filterBranchId
          ? await getEmployeeMasterData(workingHourFilter?.filterBranchId)
          : // ELSE INITIALSE THE employeeMasterData DATA
            updateMasterState('employeeMasterData', []);

        // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
        updateWorkingHourFilterDashboardData(
          'dummyFilterEmployeeId',
          workingHourFilter?.filterEmployeeId,
        );
      } else if (checkRolePermission('branchManager', authTokenData?.roles)) {
        // CALL getEmployeeMasterData

        await getEmployeeMasterData(authTokenData?.branchId);

        // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
        updateWorkingHourFilterDashboardData(
          'dummyFilterEmployeeId',
          workingHourFilter?.filterEmployeeId,
        );
      }
      // SET DATA FROM filterDurationId TO dummyFilterDurationId
      updateWorkingHourFilterDashboardData(
        'dummyFilterDurationId',
        workingHourFilter?.filterDurationId ?? 'thisWeek',
      );

      // SET DATA FROM filterFromDate TO dummyFilterFromDate
      updateWorkingHourFilterDashboardData(
        'dummyFilterFromDate',
        workingHourFilter?.filterFromDate,
      );

      // SET DATA FROM filterToDate TO dummyFilterToDate
      updateWorkingHourFilterDashboardData(
        'dummyFilterToDate',
        workingHourFilter?.filterToDate,
      );
    }
    setFilterShow(true);
  };

  // PRICE - FILTER - DRAWER OPEN
  const handlePriceDrawerOpen = async () => {
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      // GET COMPANY MASTER DATA
      await getCompanyMasterData();

      // SET DATA FROM filterCompanyId TO dummyFilterCompanyId
      updatePriceFilterDashboardData(
        'dummyFilterCompanyId',
        priceFilter?.filterCompanyId,
      );

      // CALL getLocationMasterData IF filterCompanyId EXISTING
      priceFilter?.filterCompanyId
        ? await getLocationMasterData(priceFilter?.filterCompanyId)
        : // ELSE INITIALSE THE locationMasterData DATA
          updateMasterState('locationMasterData', []);

      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updatePriceFilterDashboardData(
        'dummyFilterLocationId',
        priceFilter?.filterLocationId,
      );
    } else if (checkRolePermission('admin', authTokenData?.roles)) {
      // CALL getLocationMasterData
      await getLocationMasterData(authTokenData?.companyId);
      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updatePriceFilterDashboardData(
        'dummyFilterLocationId',
        priceFilter?.filterLocationId,
      );
    }
    setPriceFilterShow(true);
  };

  // FUEL STOCK - FILTER - DRAWER OPEN
  const handleFuelStockDrawerOpen = async () => {
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      // GET COMPANY MASTER DATA
      await getCompanyMasterData();

      // SET DATA FROM filterCompanyId TO dummyFilterCompanyId
      updateFuelStockFilterDashboardData(
        'dummyFilterCompanyId',
        fuelStockFilter?.filterCompanyId,
      );

      // CALL getLocationMasterData IF filterCompanyId EXISTING
      fuelStockFilter?.filterCompanyId
        ? await getLocationMasterData(fuelStockFilter?.filterCompanyId)
        : // ELSE INITIALSE THE locationMasterData DATA
          updateMasterState('locationMasterData', []);

      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updateFuelStockFilterDashboardData(
        'dummyFilterLocationId',
        fuelStockFilter?.filterLocationId,
      );

      // CALL getBranchMasterData IF filterCompanyId & filterLocationId EXISTING
      fuelStockFilter?.filterCompanyId && fuelStockFilter?.filterLocationId
        ? await getBranchMasterData(
            fuelStockFilter?.filterCompanyId,
            fuelStockFilter?.filterLocationId,
          )
        : // ELSE INITIALSE THE branchMasterData DATA
          updateMasterState('branchMasterData', []);

      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateFuelStockFilterDashboardData(
        'dummyFilterBranchId',
        fuelStockFilter?.filterBranchId,
      );
    } else if (checkRolePermission('admin', authTokenData?.roles)) {
      // CALL getLocationMasterData
      await getLocationMasterData(authTokenData?.companyId);
      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updateFuelStockFilterDashboardData(
        'dummyFilterLocationId',
        fuelStockFilter?.filterLocationId,
      );

      // CALL getBranchMasterData IF filterLocationId EXISTING
      authTokenData?.companyId && fuelStockFilter?.filterLocationId
        ? await getBranchMasterData(
            authTokenData?.companyId,
            fuelStockFilter?.filterLocationId,
          )
        : // ELSE INITIALSE THEbranchMasterData DATA
          updateMasterState('branchMasterData', []);

      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateFuelStockFilterDashboardData(
        'dummyFilterBranchId',
        fuelStockFilter?.filterBranchId,
      );
    } else if (checkRolePermission('locationManager', authTokenData?.roles)) {
      // CALL getBranchMasterData
      await getBranchMasterData(
        authTokenData?.companyId,
        authTokenData?.locationId,
      );
      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateFuelStockFilterDashboardData(
        'dummyFilterBranchId',
        fuelStockFilter?.filterBranchId,
      );
    }

    setFuelStockFilterShow(true);
  };

  // PUMP - FILTER - DRAWER OPEN
  const handlePumpDrawerOpen = async () => {
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      // GET COMPANY MASTER DATA
      await getCompanyMasterData();

      // SET DATA FROM filterCompanyId TO dummyFilterCompanyId
      updatePumpFilterDashboardData(
        'dummyFilterCompanyId',
        pumpFilter?.filterCompanyId,
      );

      // CALL getLocationMasterData IF filterCompanyId EXISTING
      pumpFilter?.filterCompanyId
        ? await getLocationMasterData(pumpFilter?.filterCompanyId)
        : // ELSE INITIALSE THE locationMasterData DATA
          updateMasterState('locationMasterData', []);

      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updatePumpFilterDashboardData(
        'dummyFilterLocationId',
        pumpFilter?.filterLocationId,
      );

      // CALL getBranchMasterData IF filterCompanyId & filterLocationId EXISTING
      pumpFilter?.filterCompanyId && pumpFilter?.filterLocationId
        ? await getBranchMasterData(
            pumpFilter?.filterCompanyId,
            pumpFilter?.filterLocationId,
          )
        : // ELSE INITIALSE THE branchMasterData DATA
          updateMasterState('branchMasterData', []);

      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updatePumpFilterDashboardData(
        'dummyFilterBranchId',
        pumpFilter?.filterBranchId,
      );
    } else if (checkRolePermission('admin', authTokenData?.roles)) {
      // CALL getLocationMasterData
      await getLocationMasterData(authTokenData?.companyId);
      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updatePumpFilterDashboardData(
        'dummyFilterLocationId',
        pumpFilter?.filterLocationId,
      );

      // CALL getBranchMasterData IF filterLocationId EXISTING
      authTokenData?.companyId && pumpFilter?.filterLocationId
        ? await getBranchMasterData(
            authTokenData?.companyId,
            pumpFilter?.filterLocationId,
          )
        : // ELSE INITIALSE THEbranchMasterData DATA
          updateMasterState('branchMasterData', []);

      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updatePumpFilterDashboardData(
        'dummyFilterBranchId',
        pumpFilter?.filterBranchId,
      );
    } else if (checkRolePermission('locationManager', authTokenData?.roles)) {
      // CALL getBranchMasterData
      await getBranchMasterData(
        authTokenData?.companyId,
        authTokenData?.locationId,
      );
      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updatePumpFilterDashboardData(
        'dummyFilterBranchId',
        pumpFilter?.filterBranchId,
      );
    }

    setPumpFilterShow(true);
  };

  const initialData = async () => {
    // GET EMPLOYEE  AMOUNT
    const payloadData = {
      companyId: checkRolePermission('superAdmin', authTokenData?.roles)
        ? ''
        : (authTokenData?.companyId ?? ''),
      locationId: checkRolePermission('superAdmin_admin', authTokenData?.roles)
        ? ''
        : (authTokenData?.locationId ?? ''),
      branchId: checkRolePermission(
        'superAdmin_admin_locationManager',
        authTokenData?.roles,
      )
        ? ''
        : (authTokenData?.branchId ?? ''),
      employeeId: checkRolePermission('employee', authTokenData?.roles)
        ? authTokenData?.userProfileId
        : '',
      duration: 'thisWeek',
      fromDate: getStartOfWeek(),
      toDate: getEndOfWeek(),
    };
    // GET EMPLOYEE AMOUNT
    await getCollectedAmountData(payloadData);

    // GET PRICE DETAILS
    if (
      checkRolePermission(
        'locationManager_branchManager_employee',
        authTokenData?.roles,
      )
    ) {
      await getPriceDataByLocationId(authTokenData?.locationId);
    }

    if (!name) {
      await getProfileData();
    }

    // GET CREDIT CUSTOMER COUNT
    if (
      checkRolePermission(
        'superAdmin_admin_locationManager_branchManager',
        authTokenData?.roles,
      )
    ) {
      await getCreditCustomerCount();
    }

    // GET COMPANY CONTRACT COUNT
    if (checkRolePermission('superAdmin_admin', authTokenData?.roles)) {
      await getCompanyContractCount();
    }

    // GET LOCATION AND BRANCH COUNT
    if (
      checkRolePermission(
        'superAdmin_admin_locationManager_branchManager',
        authTokenData?.roles,
      )
    ) {
      await getLocationBranchCount();
    }

    // GET USER COUNT
    await getUserCount();

    // GET FUEL STOCK
    const fuelStockPaylaod = {
      companyId: checkRolePermission('superAdmin', authTokenData?.roles)
        ? ''
        : (authTokenData?.companyId ?? ''),
      locationId: checkRolePermission('superAdmin_admin', authTokenData?.roles)
        ? ''
        : (authTokenData?.locationId ?? ''),
      branchId: checkRolePermission(
        'superAdmin_admin_locationManager',
        authTokenData?.roles,
      )
        ? ''
        : (authTokenData?.branchId ?? ''),
    };

    await getFuelStockData(fuelStockPaylaod);

    // GET PUMP COUNT
    const pumpCountPaylaod = {
      companyId: checkRolePermission('superAdmin', authTokenData?.roles)
        ? ''
        : (authTokenData?.companyId ?? ''),
      locationId: checkRolePermission('superAdmin_admin', authTokenData?.roles)
        ? ''
        : (authTokenData?.locationId ?? ''),
      branchId: checkRolePermission(
        'superAdmin_admin_locationManager',
        authTokenData?.roles,
      )
        ? ''
        : (authTokenData?.branchId ?? ''),
    };

    await getPumpCount(pumpCountPaylaod);

    // GET NOTIFICATION DATA
    await getNotification(0, 50, false);
  };

  useEffect(() => {
    localStorage.setItem(localStorageKeys?.version, version);
    initialData();
  }, []);

  return (
    <Layout appBarStyle={{ height: '60px' }}>
      <Box sx={homeScreen_style.rootSx} className={`${className}`} {...rest}>
        <Box sx={{ bgcolor: 'common.white', padding: 2, borderRadius: 2 }}>
          {/* <FuelRates /> */}
          {/* <DashboardCards /> */}
          {/* <DashboardLine /> */}

          {/* <BarChart /> */}
          {/* <AreaChart /> */}
          {/* <ScatterChart /> */}

          {/* <PieCharts /> */}
          {/* <PolarAreaChart /> */}
          {/* <RadarChart /> */}

          {/* WORKING HOUR & COLLECTED AMOUNT STATS */}
          <Box sx={homeScreen_style.cardSx}>
            <Box p={2}>
              <Grid container columnSpacing={2} alignItems="center">
                <Grid item xs={10}>
                  <DataTabs
                    tabIndex={tabIndex}
                    setTabIndex={setTabIndexFnc}
                    tabs={[
                      {
                        label: 'Sales Stats',
                        value: '1',
                      },
                      {
                        label: 'Attendance Stats',
                        value: '2',
                      },
                    ]}
                  />
                </Grid>
                <Grid item xs={2}>
                  <Box
                    sx={homeScreen_style.filterBoxSx}
                    display="flex"
                    justifyContent="center"
                    onClick={() => handleHourAmountDrawerOpen()}
                  >
                    <Badge color="primary" badgeContent=" " variant="dot">
                      <FilterIcon id="filterApplied" />
                    </Badge>
                  </Box>
                </Grid>
              </Grid>
            </Box>

            {/* Collected Amount Chart Data */}
            {(tabIndex === '1' && collectedAmountLoading === null) ||
              (collectedAmountLoading && (
                <Box>
                  {Array(1)
                    .fill(1)
                    .map((i) => (
                      <SkeletonChart height={184} />
                    ))}
                </Box>
              ))}

            {tabIndex === '1' &&
              collectedAmountLoading === false &&
              collectedAmountLoading !== null &&
              Array.isArray(collectedAmountData?.name) &&
              collectedAmountData?.name?.length > 0 && (
                <>
                  <Box sx={homeScreen_style.insightsWrapperSxx}>
                    <BarChart
                      yAxis="Amount"
                      tooltipPreviousText={'₹'}
                      labels={collectedAmountData?.name ?? []}
                      dataValue={collectedAmountData?.value ?? []}
                    />
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Typography
                      sx={{ ...homeScreen_style.totalTextSx }}
                    >{`Sales Total: ₹${numberToRupeeFormat(collectedAmountData?.totalSales)}`}</Typography>
                  </Box>
                </>
              )}
            {tabIndex === '1' &&
              collectedAmountLoading === false &&
              collectedAmountLoading !== null &&
              Array.isArray(collectedAmountData?.name) &&
              collectedAmountData?.name?.length === 0 && (
                <Typography sx={homeScreen_style.mainHeadSx}>
                  No collected amount stats were found with the current filter.
                </Typography>
              )}

            {/* Working Hours Chart Data */}
            {(tabIndex === '2' && workingHourLoading === null) ||
              (workingHourLoading && (
                <Box>
                  {Array(1)
                    .fill(1)
                    .map((i) => (
                      <SkeletonChart height={184} />
                    ))}
                </Box>
              ))}

            {tabIndex === '2' &&
              workingHourLoading === false &&
              workingHourLoading !== null &&
              Array.isArray(workingHourData?.name) &&
              workingHourData?.name?.length > 0 && (
                <>
                  <Box sx={homeScreen_style.insightsWrapperSxx}>
                    <BarChart
                      yAxis="Hours"
                      tooltipAfterText="hrs"
                      labels={workingHourData?.name ?? []}
                      dataValue={workingHourData?.value ?? []}
                    />
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Typography
                      sx={{ ...homeScreen_style.totalTextSx }}
                    >{`Working Hours Total: ${workingHourData?.totalWorkingHours} Hrs`}</Typography>
                  </Box>
                </>
              )}
            {tabIndex === '2' &&
              workingHourLoading === false &&
              workingHourLoading !== null &&
              Array.isArray(workingHourData?.name) &&
              workingHourData?.name?.length === 0 && (
                <Typography sx={homeScreen_style.mainHeadSx}>
                  No working hour stats were found with the current filter.
                </Typography>
              )}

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
                onClick={() => onAttendancePageClick()}
              >
                <Typography
                  sx={{ ...homeScreen_style.insightsTextSxx, pr: 0.5 }}
                >
                  Click here to view detail
                </Typography>

                <RightArrowIcon />
              </Box>
            </Box>
          </Box>

          {/* FUEL STOCK */}
          {checkRolePermission(
            'superAdmin_admin_locationManager_branchManager',
            authTokenData?.roles,
          ) && (
            <Box sx={homeScreen_style.cardSx}>
              <Box p={2}>
                <Grid container columnSpacing={2} alignItems="center">
                  <Grid
                    item
                    xs={
                      checkRolePermission(
                        'superAdmin_admin_locationManager',
                        authTokenData?.roles,
                      )
                        ? 10
                        : 12
                    }
                  >
                    <Typography
                      sx={{ ...homeScreen_style.insightsTextSx, pl: 0 }}
                    >
                      Fuel Stock Availability
                    </Typography>
                  </Grid>
                  <Grid item xs={2}>
                    {checkRolePermission(
                      'superAdmin_admin_locationManager',
                      authTokenData?.roles,
                    ) && (
                      <Box
                        sx={homeScreen_style.filterBoxSx}
                        display="flex"
                        justifyContent="center"
                        onClick={() => handleFuelStockDrawerOpen()}
                      >
                        {(checkRolePermission(
                          'superAdmin',
                          authTokenData?.roles,
                        ) &&
                          (fuelStockFilter?.filterCompanyId?.length > 0 ||
                            fuelStockFilter?.filterLocationId?.length > 0 ||
                            fuelStockFilter?.filterBranchId?.length > 0)) ||
                        (checkRolePermission('admin', authTokenData?.roles) &&
                          (fuelStockFilter?.filterLocationId?.length > 0 ||
                            fuelStockFilter?.filterBranchId?.length > 0)) ||
                        (checkRolePermission(
                          'locationManager',
                          authTokenData?.roles,
                        ) &&
                          fuelStockFilter?.filterBranchId?.length > 0) ? (
                          <Badge color="primary" badgeContent=" " variant="dot">
                            <FilterIcon id="filterApplied" />
                          </Badge>
                        ) : (
                          <FilterIcon id="filter" />
                        )}
                      </Box>
                    )}
                  </Grid>
                </Grid>

                {/* SHOW INFO FOR SUPER ADMIN & ADMIN TO CHOOSE COMPANY & LOCATION */}
                {/* {Array.isArray(fuelStockStatsData) &&
              fuelStockStatsData?.length === 0 ? (
                (checkRolePermission('superAdmin', authTokenData?.roles) &&
                  fuelStockFilter?.filterCompanyId?.length === 0 &&
                  fuelStockFilter?.filterLocationId?.length === 0 &&
                  fuelStockFilter?.filterBranchId?.length === 0) ||
                (checkRolePermission('admin', authTokenData?.roles) &&
                  fuelStockFilter?.filterLocationId?.length === 0 &&
                  fuelStockFilter?.filterBranchId?.length === 0) ||
                (checkRolePermission('locationManager', authTokenData?.roles) &&
                  fuelStockFilter?.filterBranchId?.length === 0) ? (
                  <Box mt={1} mb={1.5}>
                    <InfoBanner
                      message={
                        checkRolePermission('superAdmin', authTokenData?.roles)
                          ? `Choose a company, location and branch to check fuel stock.`
                          : checkRolePermission('admin', authTokenData?.roles)
                            ? `Choose a location and branch to check fuel stock.`
                            : `Choose a branch to check fuel stock.`
                      }
                    />
                  </Box>
                ) : (
                  <></>
                )
              ) : null} */}
                {Array.isArray(fuelStockStatsData) &&
                  fuelStockStatsData?.length > 0 &&
                  fuelStockStatsData.some(
                    (val) =>
                      val?.tankMaximumCapacity > 0 ||
                      val?.tankMaximumCapacity !== null,
                  ) && (
                    <Box sx={homeScreen_style.fuelStockSx}>
                      {fuelStockStatsData?.map(
                        (val, i) =>
                          val?.tankMaximumCapacity > 0 && (
                            <Box pb={1} key={i}>
                              <LinearProgressBar
                                labelName={val?.name}
                                value={val?.percentage}
                                availableValue={val?.available}
                                showAvailable
                                maximumValue={val?.tankMaximumCapacity}
                                showMaximum
                                labelNameStyle={{ fontWeight: 500 }}
                              />
                            </Box>
                          ),
                      )}
                    </Box>
                  )}
                {(checkRolePermission('superAdmin', authTokenData?.roles) &&
                  fuelStockFilter?.filterCompanyId?.length > 0 &&
                  fuelStockFilter?.filterLocationId?.length > 0 &&
                  fuelStockFilter?.filterBranchId?.length > 0 &&
                  Array.isArray(fuelStockStatsData) &&
                  fuelStockStatsData?.length === 0) ||
                (checkRolePermission('admin', authTokenData?.roles) &&
                  fuelStockFilter?.filterLocationId?.length > 0 &&
                  fuelStockFilter?.filterBranchId?.length > 0 &&
                  Array.isArray(fuelStockStatsData) &&
                  fuelStockStatsData?.length === 0) ||
                (checkRolePermission('locationManager', authTokenData?.roles) &&
                  fuelStockFilter?.filterBranchId?.length > 0 &&
                  Array.isArray(fuelStockStatsData) &&
                  fuelStockStatsData?.length === 0) ||
                (checkRolePermission(
                  'branchManager_employee',
                  authTokenData?.roles,
                ) &&
                  Array.isArray(fuelStockStatsData) &&
                  fuelStockStatsData?.length === 0) ||
                (Array.isArray(fuelStockStatsData) &&
                  fuelStockStatsData.every(
                    (val) =>
                      val?.tankMaximumCapacity === 0 ||
                      val?.tankMaximumCapacity === null,
                  )) ? (
                  <Typography sx={homeScreen_style.mainHeadSx}>
                    No fuel stock were found.
                  </Typography>
                ) : (
                  <></>
                )}
                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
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
                    onClick={() => onFuelStockPageClick()}
                  >
                    <Typography
                      sx={{ ...homeScreen_style.insightsTextSxx, pr: 0.5 }}
                    >
                      Click here to view detail
                    </Typography>

                    <RightArrowIcon />
                  </Box>
                </Box>
              </Box>
            </Box>
          )}

          {/* PRICE */}
          <Box sx={homeScreen_style.cardSx}>
            <Box p={2}>
              <Grid container columnSpacing={2} alignItems="center">
                <Grid
                  item
                  xs={
                    checkRolePermission(
                      'superAdmin_admin',
                      authTokenData?.roles,
                    )
                      ? 10
                      : 12
                  }
                >
                  <Typography
                    sx={{ ...homeScreen_style.insightsTextSx, pl: 0 }}
                  >
                    Price Details
                  </Typography>
                </Grid>
                <Grid item xs={2}>
                  {checkRolePermission(
                    'superAdmin_admin',
                    authTokenData?.roles,
                  ) && (
                    <Box
                      sx={homeScreen_style.filterBoxSx}
                      display="flex"
                      justifyContent="center"
                      onClick={() => handlePriceDrawerOpen()}
                    >
                      {(checkRolePermission(
                        'superAdmin',
                        authTokenData?.roles,
                      ) &&
                        (priceFilter?.filterCompanyId?.length === 0 ||
                          priceFilter?.filterLocationId?.length === 0)) ||
                      (checkRolePermission('admin', authTokenData?.roles) &&
                        priceFilter?.filterLocationId?.length === 0) ? (
                        <FilterIcon id="filter" />
                      ) : (
                        <Badge color="primary" badgeContent=" " variant="dot">
                          <FilterIcon id="filterApplied" />
                        </Badge>
                      )}
                    </Box>
                  )}
                </Grid>
              </Grid>

              {/* SHOW INFO FOR SUPER ADMIN & ADMIN TO CHOOSE COMPANY & LOCATION */}
              {(checkRolePermission('superAdmin', authTokenData?.roles) &&
                priceFilter?.filterCompanyId?.length === 0 &&
                priceFilter?.filterLocationId?.length === 0) ||
              (checkRolePermission('admin', authTokenData?.roles) &&
                priceFilter?.filterLocationId?.length === 0) ? (
                <Box mt={1} mb={1.5}>
                  <InfoBanner
                    message={
                      checkRolePermission('superAdmin', authTokenData?.roles)
                        ? `Choose a company and location to check prices.`
                        : `Choose a location to check prices.`
                    }
                  />
                </Box>
              ) : (
                <></>
              )}
              {typeof priceData?.data === 'object' &&
                Object.keys(priceData?.data)?.length > 0 && (
                  <Box sx={homeScreen_style.insightsWrapperSxPrice}>
                    <PriceInsightsCard />
                  </Box>
                )}
              {(checkRolePermission('superAdmin', authTokenData?.roles) &&
                priceFilter?.filterCompanyId?.length > 0 &&
                priceFilter?.filterLocationId?.length > 0 &&
                typeof priceData?.data === 'object' &&
                Object.keys(priceData?.data)?.length === 0) ||
              (checkRolePermission('admin', authTokenData?.roles) &&
                priceFilter?.filterLocationId?.length > 0 &&
                typeof priceData?.data === 'object' &&
                Object.keys(priceData?.data)?.length === 0) ||
              (typeof priceData?.data === 'object' &&
                Object.keys(priceData?.data)?.length === 0) ? (
                <Typography sx={homeScreen_style.mainHeadSx}>
                  No prices were found.
                </Typography>
              ) : (
                <></>
              )}
              {checkRolePermission(
                'superAdmin_admin_locationManager',
                authTokenData?.roles,
              ) && (
                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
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
                    onClick={() => onPricePageClick()}
                  >
                    <Typography
                      sx={{ ...homeScreen_style.insightsTextSxx, pr: 0.5 }}
                    >
                      Click here to view detail
                    </Typography>

                    <RightArrowIcon />
                  </Box>
                </Box>
              )}
            </Box>
          </Box>

          {/* PUMP DETAILS */}
          <Box sx={homeScreen_style.cardSx}>
            <Box p={2}>
              <Grid container columnSpacing={2} alignItems="center">
                <Grid
                  item
                  xs={
                    checkRolePermission(
                      'superAdmin_admin_locationManager',
                      authTokenData?.roles,
                    )
                      ? 10
                      : 12
                  }
                >
                  <Typography
                    sx={{ ...homeScreen_style.insightsTextSx, pl: 0 }}
                  >
                    {pumpData?.totalPumpCount
                      ? `Pump Details (${pumpData?.totalPumpCount})`
                      : 'Pump Details'}
                  </Typography>
                </Grid>
                <Grid item xs={2}>
                  {checkRolePermission(
                    'superAdmin_admin_locationManager',
                    authTokenData?.roles,
                  ) && (
                    <Box
                      sx={homeScreen_style.filterBoxSx}
                      display="flex"
                      justifyContent="center"
                      onClick={() => handlePumpDrawerOpen()}
                    >
                      {(checkRolePermission(
                        'superAdmin',
                        authTokenData?.roles,
                      ) &&
                        (pumpFilter?.filterCompanyId?.length > 0 ||
                          pumpFilter?.filterLocationId?.length > 0 ||
                          pumpFilter?.filterBranchId?.length > 0)) ||
                      (checkRolePermission('admin', authTokenData?.roles) &&
                        (pumpFilter?.filterLocationId?.length > 0 ||
                          pumpFilter?.filterBranchId?.length > 0)) ||
                      (checkRolePermission(
                        'locationManager',
                        authTokenData?.roles,
                      ) &&
                        pumpFilter?.filterBranchId?.length > 0) ? (
                        <Badge color="primary" badgeContent=" " variant="dot">
                          <FilterIcon id="filterApplied" />
                        </Badge>
                      ) : (
                        <FilterIcon id="filter" />
                      )}
                    </Box>
                  )}
                </Grid>
              </Grid>
            </Box>
            {pumpLoading === false &&
              pumpLoading !== null &&
              Array.isArray(pumpData?.data) &&
              pumpData?.data?.length > 0 && (
                <Box sx={homeScreen_style.insightsWrapperSx}>
                  <DoughnutChart
                    labels={pumpData?.name ?? []}
                    dataValue={pumpData?.value ?? []}
                    backgroundColor={[
                      'rgb(255, 99, 132)',
                      'rgb(54, 162, 235)',
                      'rgb(255, 205, 86)',
                      'rgb(75, 192, 192)',
                      'rgb(153, 102, 255)',
                    ]}
                    // position="top"
                  />
                </Box>
              )}

            {pumpLoading === false &&
              pumpLoading !== null &&
              Array.isArray(pumpData?.data) &&
              pumpData?.data?.length === 0 &&
              ((checkRolePermission('superAdmin', authTokenData?.roles) &&
                (pumpFilter?.filterCompanyId ||
                  pumpFilter?.filterLocationId ||
                  pumpFilter?.filterBranchId)) ||
              (checkRolePermission('admin', authTokenData?.roles) &&
                (pumpFilter?.filterLocationId || pumpFilter?.filterBranchId)) ||
              (checkRolePermission('locationManager', authTokenData?.roles) &&
                pumpFilter?.filterBranchId) ? (
                <EmptyState
                  IconRequired={<PumpEmptyState height={100} width={100} />}
                  mainHead={
                    checkRolePermission(
                      'superAdmin_admin_locationManager',
                      authTokenData?.roles,
                    )
                      ? 'No pumps were found with the current filter.'
                      : 'No pumps were found.'
                  }
                  mainHeadStyle={{ fontSize: '12px', pb: 2 }}
                  iconStyle={{ py: 0 }}
                />
              ) : (
                <EmptyState
                  IconRequired={<PumpEmptyState height={100} width={100} />}
                  mainHead="No pumps were found."
                  mainHeadStyle={{ fontSize: '12px', pb: 2 }}
                  iconStyle={{ py: 0 }}
                />
              ))}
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
                onClick={() => onPumpPageClick()}
              >
                <Typography
                  sx={{ ...homeScreen_style.insightsTextSxx, pr: 0.5 }}
                >
                  {pumpData?.totalPumpCount
                    ? 'Click here to view detail'
                    : 'Click here to add pump'}
                </Typography>

                <RightArrowIcon />
              </Box>
            </Box>
          </Box>

          {/* CREDIT CUSTOMER DETAILS */}
          {checkRolePermission(
            'superAdmin_admin_locationManager_branchManager',
            authTokenData?.roles,
          ) && <CreditCustomerInsightsCard />}

          {/* COMPANY DETAILS */}
          <CompanyInsightsCard />

          {/* LOCATION & BRANCH DETAILS */}
          <LocationBranchInsightsCard />

          {/* USER DETAILS */}
          <UserInsightsCard />
        </Box>

        {/* WORKING HOURS & COLLECTED AMOUNT FILTER */}
        <FilterDrawer
          onCancel={clearFilterDataFns}
          onApply={onApplyFilter}
          filterShow={filterShow}
          filters={filters}
          handleClickFnc={handleClickFunction}
        />
        {/* PRICE FILTER */}
        <FilterDrawer
          onCancel={clearPriceFilterDataFns}
          onApply={onApplyPriceFilter}
          filterShow={priceFilterShow}
          filters={priceFilters}
          handleClickFnc={handlePriceClickFunction}
        />

        {/* FUEL STOCK FILTER */}
        <FilterDrawer
          onCancel={clearFuelStockFilterDataFns}
          onApply={onApplyFuelStockFilter}
          filterShow={fuelStockFilterShow}
          filters={fuelStockFilters}
          handleClickFnc={handleFuelStockClickFunction}
        />

        {/* PUMP FILTER */}
        <FilterDrawer
          onCancel={clearPumpFilterDataFns}
          onApply={onApplyPumpFilter}
          filterShow={pumpFilterShow}
          filters={pumpFilters}
          handleClickFnc={handlePumpClickFunction}
        />
      </Box>
    </Layout>
  );
}
