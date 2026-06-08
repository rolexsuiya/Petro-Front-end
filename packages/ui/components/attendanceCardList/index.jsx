import { Badge, Box, Grid, Typography } from '@mui/material';
import { useAttendance } from '@petroleum/store/attendance';
import { useMaster } from '@petroleum/store/master';
import {
  checkRolePermission,
  convertSecsToHours,
  localStorageKeys,
  numberToRupeeFormat,
  parseJwt,
} from '@petroleum/utils';
import { useDebounceFn } from 'ahooks';
import { useState } from 'react';
import toast from 'react-hot-toast';
import {
  AttendanceEmptyStateIcon,
  CloseIcon,
  Drawer,
  FilterIcon,
  Input,
  SearchIcon,
  WorksheetEmptyState,
} from '../../atoms';
import { DateRangePicker } from '../../atoms/datePicker';
import { EmptyState } from '../emptyState';
import { FilterDrawer } from '../filterDrawer';
import { LoadMoreComponent } from '../loadMoreComponent';
import { SkeletonCard } from '../skeletonCard';
import { WorksheetListCard } from '../worksheetListCard';
import { attendanceCardList_style } from './style';
import { AttendanceRoleWiseStatsCard } from '../attendanceRoleWiseStatsCard';

function AttendanceCardList(props) {
  const { className = '', rootStyle = {}, editClick, ...rest } = props;

  const [filterShow, setFilterShow] = useState(false);
  const [statsRolerawerOpen, setStatsRolerawerOpen] = useState(false);

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const {
    attendanceState,
    loading,
    updateAttendanceData,
    getAttendanceStatsData,
    getAttendanceStatsDataRoleWise,
  } = useAttendance();

  const {
    overAllStatsData,
    overAllStatsDataRoleWise,
    totalAttendanceStatsDataCount,
    offset,
    limit,
    search,
    dummyFilterCompanyId,
    filterCompanyId,
    dummyFilterLocationId,
    filterLocationId,
    dummyFilterBranchId,
    filterBranchId,
    dummyFilterEmployeeId,
    filterEmployeeId,
    fromDate,
    toDate,
  } = attendanceState;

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

  const filters = checkRolePermission('superAdmin', authTokenData?.roles)
    ? [
        {
          name: 'Choose Company',
          noDataFoundMessage: 'No companies were found.',
          keyName: 'dummyFilterCompanyId',
          data: companyMasterData,
          filterData: dummyFilterCompanyId,
        },
        {
          name: 'Choose Location',
          noDataFoundMessage: 'No locations were found.',
          keyName: 'dummyFilterLocationId',
          data: locationMasterData,
          filterData: dummyFilterLocationId,
        },
        {
          name: 'Choose Branch',
          noDataFoundMessage: 'No branches were found.',
          keyName: 'dummyFilterBranchId',
          data: branchMasterData,
          filterData: dummyFilterBranchId,
        },
        {
          name: 'Choose Employee',
          noDataFoundMessage: 'No employees were found.',
          keyName: 'dummyFilterEmployeeId',
          data: employeeMasterData,
          filterData: dummyFilterEmployeeId,
        },
      ]
    : checkRolePermission('admin', authTokenData?.roles)
      ? [
          {
            name: 'Choose Location',
            noDataFoundMessage: 'No locations were found.',
            keyName: 'dummyFilterLocationId',
            data: locationMasterData,
            filterData: dummyFilterLocationId,
          },
          {
            name: 'Choose Branch',
            noDataFoundMessage: 'No branches were found.',
            keyName: 'dummyFilterBranchId',
            data: branchMasterData,
            filterData: dummyFilterBranchId,
          },
          {
            name: 'Choose Employee',
            noDataFoundMessage: 'No employees were found.',
            keyName: 'dummyFilterEmployeeId',
            data: employeeMasterData,
            filterData: dummyFilterEmployeeId,
          },
        ]
      : checkRolePermission('locationManager', authTokenData?.roles)
        ? [
            {
              name: 'Choose Branch',
              noDataFoundMessage: 'No branches were found.',
              keyName: 'dummyFilterBranchId',
              data: branchMasterData,
              filterData: dummyFilterBranchId,
            },
            {
              name: 'Choose Employee',
              noDataFoundMessage: 'No employees were found.',
              keyName: 'dummyFilterEmployeeId',
              data: employeeMasterData,
              filterData: dummyFilterEmployeeId,
            },
          ]
        : checkRolePermission('branchManager', authTokenData?.roles)
          ? [
              {
                name: 'Choose Employee',
                noDataFoundMessage: 'No employees were found.',
                keyName: 'dummyFilterEmployeeId',
                data: employeeMasterData,
                filterData: dummyFilterEmployeeId,
              },
            ]
          : [];

  const setViewData = async (value) => {
    editClick(value?.userProfileId);
  };

  const roleWiswView = async (value) => {
    const res = await getAttendanceStatsDataRoleWise(
      value?.userProfileId,
      fromDate ?? '',
      toDate ?? '',
    );
    if (Array.isArray(res) && res?.length > 0) {
      setStatsRolerawerOpen(true);
    } else {
      toast.error('User having only one role.');
    }
  };

  // CANCEL
  const onCancel = () => {
    setStatsRolerawerOpen(false);
    updateAttendanceData('overAllStatsDataRoleWise', []);
  };

  const handleSearchClear = async () => {
    await getAttendanceStatsData(
      0,
      10,
      '',
      checkRolePermission('superAdmin', authTokenData?.roles)
        ? filterCompanyId
          ? filterCompanyId
          : ''
        : (authTokenData?.companyId ?? ''),
      checkRolePermission('superAdmin_admin', authTokenData?.roles)
        ? filterLocationId
          ? filterLocationId
          : ''
        : (authTokenData?.locationId ?? ''),
      checkRolePermission(
        'superAdmin_admin_locationManager',
        authTokenData?.roles,
      )
        ? filterBranchId
          ? filterBranchId
          : ''
        : (authTokenData?.branchId ?? ''),
      checkRolePermission(
        'superAdmin_admin_locationManager_branchManager',
        authTokenData?.roles,
      )
        ? filterEmployeeId
          ? filterEmployeeId
          : ''
        : (authTokenData?.userProfileId ?? ''),
      fromDate ?? '',
      toDate ?? '',
      false,
    );
  };

  // SEARCH ATTENDANCE STATS FUNCTION
  const setOnSearchFnc = async (value) => {
    updateAttendanceData('search', value);
    if (value?.length === 0) {
      // Cancel the debounced search when clearing the input
      cancelDebouncedSearch();
      await getAttendanceStatsData(
        0,
        10,
        value ?? '',
        checkRolePermission('superAdmin', authTokenData?.roles)
          ? filterCompanyId
            ? filterCompanyId
            : ''
          : (authTokenData?.companyId ?? ''),
        checkRolePermission('superAdmin_admin', authTokenData?.roles)
          ? filterLocationId
            ? filterLocationId
            : ''
          : (authTokenData?.locationId ?? ''),
        checkRolePermission(
          'superAdmin_admin_locationManager',
          authTokenData?.roles,
        )
          ? filterBranchId
            ? filterBranchId
            : ''
          : (authTokenData?.branchId ?? ''),
        checkRolePermission(
          'superAdmin_admin_locationManager_branchManager',
          authTokenData?.roles,
        )
          ? filterEmployeeId
            ? filterEmployeeId
            : ''
          : (authTokenData?.userProfileId ?? ''),
        fromDate ?? '',
        toDate ?? '',
        false,
      );
    } else {
      debouncedSearch(value);
    }
  };

  // Debounced search function using ahooks
  const { run: debouncedSearch, cancel: cancelDebouncedSearch } = useDebounceFn(
    async (value) => {
      await getAttendanceStatsData(
        0,
        10,
        value ?? '',
        checkRolePermission('superAdmin', authTokenData?.roles)
          ? filterCompanyId
            ? filterCompanyId
            : ''
          : (authTokenData?.companyId ?? ''),
        checkRolePermission('superAdmin_admin', authTokenData?.roles)
          ? filterLocationId
            ? filterLocationId
            : ''
          : (authTokenData?.locationId ?? ''),
        checkRolePermission(
          'superAdmin_admin_locationManager',
          authTokenData?.roles,
        )
          ? filterBranchId
            ? filterBranchId
            : ''
          : (authTokenData?.branchId ?? ''),
        checkRolePermission(
          'superAdmin_admin_locationManager_branchManager',
          authTokenData?.roles,
        )
          ? filterEmployeeId
            ? filterEmployeeId
            : ''
          : (authTokenData?.userProfileId ?? ''),
        fromDate ?? '',
        toDate ?? '',
        false,
      );
    },
    { wait: 1000 },
  );

  const clearFilterDataFns = async (type) => {
    setFilterShow(false);
    if (type === 'reset') {
      await getAttendanceStatsData(
        0,
        10,
        search ?? '',
        checkRolePermission('superAdmin', authTokenData?.roles)
          ? ''
          : (authTokenData?.companyId ?? ''),
        checkRolePermission('superAdmin_admin', authTokenData?.roles)
          ? ''
          : (authTokenData?.locationId ?? ''),
        checkRolePermission(
          'superAdmin_admin_locationManager',
          authTokenData?.roles,
        )
          ? ''
          : (authTokenData?.branchId ?? ''),
        checkRolePermission(
          'superAdmin_admin_locationManager_branchManager',
          authTokenData?.roles,
        )
          ? ''
          : (authTokenData?.userProfileId ?? ''),
        fromDate ?? '',
        toDate ?? '',
        false,
      );
    } else {
      //
    }
  };

  const onApplyFilter = async () => {
    setFilterShow(false);
    await getAttendanceStatsData(
      0,
      10,
      search ?? '',
      checkRolePermission('superAdmin', authTokenData?.roles)
        ? dummyFilterCompanyId
          ? dummyFilterCompanyId
          : ''
        : (authTokenData?.companyId ?? ''),
      checkRolePermission('superAdmin_admin', authTokenData?.roles)
        ? dummyFilterLocationId
          ? dummyFilterLocationId
          : ''
        : (authTokenData?.locationId ?? ''),
      checkRolePermission(
        'superAdmin_admin_locationManager',
        authTokenData?.roles,
      )
        ? dummyFilterBranchId
          ? dummyFilterBranchId
          : ''
        : (authTokenData?.branchId ?? ''),
      checkRolePermission(
        'superAdmin_admin_locationManager_branchManager',
        authTokenData?.roles,
      )
        ? dummyFilterEmployeeId
          ? dummyFilterEmployeeId
          : ''
        : (authTokenData?.userProfileId ?? ''),
      fromDate ?? '',
      toDate ?? '',
      false,
    );
  };

  const onDateFilter = async (type, value) => {
    if (type === 'fromDate') {
      await getAttendanceStatsData(
        0,
        10,
        search ?? '',
        checkRolePermission('superAdmin', authTokenData?.roles)
          ? filterCompanyId
            ? filterCompanyId
            : ''
          : (authTokenData?.companyId ?? ''),
        checkRolePermission('superAdmin_admin', authTokenData?.roles)
          ? filterLocationId
            ? filterLocationId
            : ''
          : (authTokenData?.locationId ?? ''),
        checkRolePermission(
          'superAdmin_admin_locationManager',
          authTokenData?.roles,
        )
          ? filterBranchId
            ? filterBranchId
            : ''
          : (authTokenData?.branchId ?? ''),
        checkRolePermission(
          'superAdmin_admin_locationManager_branchManager',
          authTokenData?.roles,
        )
          ? filterEmployeeId
            ? filterEmployeeId
            : ''
          : (authTokenData?.userProfileId ?? ''),
        value ?? '',
        toDate ?? '',
        false,
      );
    } else if (type === 'toDate') {
      if (new Date(fromDate) > value) {
        updateAttendanceData('toDate', toDate);
        return toast.error('The end date must be later than the start date.');
      } else {
        await getAttendanceStatsData(
          0,
          10,
          search ?? '',
          checkRolePermission('superAdmin', authTokenData?.roles)
            ? filterCompanyId
              ? filterCompanyId
              : ''
            : (authTokenData?.companyId ?? ''),
          checkRolePermission('superAdmin_admin', authTokenData?.roles)
            ? filterLocationId
              ? filterLocationId
              : ''
            : (authTokenData?.locationId ?? ''),
          checkRolePermission(
            'superAdmin_admin_locationManager',
            authTokenData?.roles,
          )
            ? filterBranchId
              ? filterBranchId
              : ''
            : (authTokenData?.branchId ?? ''),
          checkRolePermission(
            'superAdmin_admin_locationManager_branchManager',
            authTokenData?.roles,
          )
            ? filterEmployeeId
              ? filterEmployeeId
              : ''
            : (authTokenData?.userProfileId ?? ''),
          fromDate ?? '',
          value ?? '',
          false,
        );
      }
    }
  };

  // FILTER - DRAWER OPEN
  const handleDrawerOpen = async () => {
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      // GET COMPANY MASTER DATA
      await getCompanyMasterData();

      // SET DATA FROM filterCompanyId TO dummyFilterCompanyId
      updateAttendanceData('dummyFilterCompanyId', filterCompanyId);

      // CALL getLocationMasterData IF filterCompanyId EXISTING
      filterCompanyId
        ? await getLocationMasterData(filterCompanyId)
        : // ELSE INITIALSE THE locationMasterData DATA
          updateMasterState('locationMasterData', []);

      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updateAttendanceData('dummyFilterLocationId', filterLocationId);

      // CALL getBranchMasterData IF filterCompanyId & filterLocationId EXISTING
      filterCompanyId && filterLocationId
        ? await getBranchMasterData(filterCompanyId, filterLocationId)
        : // ELSE INITIALSE THE branchMasterData DATA
          updateMasterState('branchMasterData', []);

      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateAttendanceData('dummyFilterBranchId', filterBranchId);

      // CALL getEmployeeMasterData IF filterBranchId EXISTING
      filterBranchId
        ? await getEmployeeMasterData(filterBranchId)
        : // ELSE INITIALSE THE employeeMasterData DATA
          updateMasterState('employeeMasterData', []);

      // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
      updateAttendanceData('dummyFilterEmployeeId', filterEmployeeId);
    } else if (checkRolePermission('admin', authTokenData?.roles)) {
      // CALL getLocationMasterData
      await getLocationMasterData(authTokenData?.companyId);
      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updateAttendanceData('dummyFilterLocationId', filterLocationId);

      // CALL getBranchMasterData IF filterLocationId EXISTING
      authTokenData?.companyId && filterLocationId
        ? await getBranchMasterData(authTokenData?.companyId, filterLocationId)
        : // ELSE INITIALSE THEbranchMasterData DATA
          updateMasterState('branchMasterData', []);

      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateAttendanceData('dummyFilterBranchId', filterBranchId);

      // CALL getEmployeeMasterData IF filterBranchId EXISTING
      filterBranchId
        ? await getEmployeeMasterData(filterBranchId)
        : // ELSE INITIALSE THE employeeMasterData DATA
          updateMasterState('employeeMasterData', []);

      // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
      updateAttendanceData('dummyFilterEmployeeId', filterEmployeeId);
    } else if (checkRolePermission('locationManager', authTokenData?.roles)) {
      // CALL getBranchMasterData
      await getBranchMasterData(
        authTokenData?.companyId,
        authTokenData?.locationId,
      );
      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateAttendanceData('dummyFilterBranchId', filterBranchId);

      // CALL getEmployeeMasterData IF filterBranchId EXISTING
      filterBranchId
        ? await getEmployeeMasterData(filterBranchId)
        : // ELSE INITIALSE THE employeeMasterData DATA
          updateMasterState('employeeMasterData', []);

      // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
      updateAttendanceData('dummyFilterEmployeeId', filterEmployeeId);
    } else if (checkRolePermission('branchManager', authTokenData?.roles)) {
      // CALL getEmployeeMasterData

      await getEmployeeMasterData(authTokenData?.branchId);

      // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
      updateAttendanceData('dummyFilterEmployeeId', filterEmployeeId);
    }

    setFilterShow(true);
  };

  // FILTER - HANDLE CLICK FUNCTION
  const handleClickFunction = async (type, value) => {
    if (type === 'dummyFilterCompanyId' && value) {
      dummyFilterLocationId &&
        updateAttendanceData('dummyFilterLocationId', '');

      dummyFilterBranchId && updateAttendanceData('dummyFilterBranchId', '');

      dummyFilterEmployeeId &&
        updateAttendanceData('dummyFilterEmployeeId', '');

      locationMasterData && updateMasterState('locationMasterData', []);
      branchMasterData && updateMasterState('branchMasterData', []);
      employeeMasterData && updateMasterState('employeeMasterData', []);
      await getLocationMasterData(value);
    } else if (type === 'dummyFilterLocationId' && value) {
      dummyFilterBranchId && updateAttendanceData('dummyFilterBranchId', '');

      dummyFilterEmployeeId &&
        updateAttendanceData('dummyFilterEmployeeId', '');

      branchMasterData && updateMasterState('branchMasterData', []);
      employeeMasterData && updateMasterState('employeeMasterData', []);
      await getBranchMasterData(dummyFilterCompanyId, value);
    } else if (type === 'dummyFilterBranchId' && value) {
      dummyFilterEmployeeId &&
        updateAttendanceData('dummyFilterEmployeeId', '');

      employeeMasterData && updateMasterState('employeeMasterData', []);
      await getEmployeeMasterData(value);
    }

    updateAttendanceData(type, value);
  };

  const onShowMoreClick = async () => {
    await getAttendanceStatsData(
      offset + 1,
      limit ?? 10,
      search ?? '',
      checkRolePermission('superAdmin', authTokenData?.roles)
        ? filterCompanyId
          ? filterCompanyId
          : ''
        : (authTokenData?.companyId ?? ''),
      checkRolePermission('superAdmin_admin', authTokenData?.roles)
        ? filterLocationId
          ? filterLocationId
          : ''
        : (authTokenData?.locationId ?? ''),
      checkRolePermission(
        'superAdmin_admin_locationManager',
        authTokenData?.roles,
      )
        ? filterBranchId
          ? filterBranchId
          : ''
        : (authTokenData?.branchId ?? ''),
      checkRolePermission(
        'superAdmin_admin_locationManager_branchManager',
        authTokenData?.roles,
      )
        ? filterEmployeeId
          ? filterEmployeeId
          : ''
        : (authTokenData?.userProfileId ?? ''),
      fromDate ?? '',
      toDate ?? '',
      true,
    );
  };

  return (
    <Box
      sx={{
        ...attendanceCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}
      <Box py={1}>
        <Grid container columnSpacing={2} spacing={1.5} alignItems="center">
          <Grid item xs={6}>
            <Box sx={attendanceCardList_style.date}>
              <DateRangePicker
                dateFormat="dd-MM-yyyy"
                startDate={fromDate ? new Date(fromDate) : ''}
                onChange={(value) => onDateFilter('fromDate', value)}
                maxDate={new Date()}
                showYearDropdown
                showMonthDropdown
              />
            </Box>
          </Grid>

          <Grid item xs={6}>
            <Box sx={attendanceCardList_style.date}>
              <DateRangePicker
                dateFormat="dd-MM-yyyy"
                startDate={toDate ? new Date(toDate) : ''}
                onChange={(value) => onDateFilter('toDate', value)}
                maxDate={new Date()}
                showYearDropdown
                showMonthDropdown
              />
            </Box>
          </Grid>

          {checkRolePermission(
            'superAdmin_admin_locationManager_branchManager',
            authTokenData?.roles,
          ) && (
            <>
              <Grid
                item
                xs={
                  checkRolePermission(
                    'superAdmin_admin_locationManager_branchManager',
                    authTokenData?.roles,
                  )
                    ? 10
                    : 12
                }
              >
                <Input
                  id="search"
                  placeholder={'Search by employee name or mobile'}
                  textFieldStyle={attendanceCardList_style.searchFiledSx}
                  onChange={(e) => setOnSearchFnc(e?.target.value)}
                  value={search}
                  startAdornment={!search?.length > 0 && <SearchIcon />}
                  endAdornment={
                    search?.length > 0 && (
                      <Box
                        onClick={() => handleSearchClear()}
                        sx={{ cursor: 'pointer' }}
                      >
                        <CloseIcon />
                      </Box>
                    )
                  }
                />
              </Grid>

              {checkRolePermission(
                'superAdmin_admin_locationManager_branchManager',
                authTokenData?.roles,
              ) && (
                <Grid item xs={2}>
                  <Box
                    sx={attendanceCardList_style.filterBoxSx}
                    display="flex"
                    justifyContent="center"
                    onClick={() => handleDrawerOpen()}
                  >
                    {(checkRolePermission('superAdmin', authTokenData?.roles) &&
                      (filterCompanyId?.length > 0 ||
                        filterLocationId?.length > 0 ||
                        filterBranchId?.length > 0 ||
                        filterEmployeeId?.length > 0)) ||
                    (checkRolePermission('admin', authTokenData?.roles) &&
                      (filterLocationId?.length > 0 ||
                        filterBranchId?.length > 0 ||
                        filterEmployeeId?.length > 0)) ||
                    (checkRolePermission(
                      'locationManager',
                      authTokenData?.roles,
                    ) &&
                      (filterBranchId?.length > 0 ||
                        filterEmployeeId?.length > 0)) ||
                    (checkRolePermission(
                      'branchManager',
                      authTokenData?.roles,
                    ) &&
                      filterEmployeeId?.length > 0) ? (
                      <Badge color="primary" badgeContent=" " variant="dot">
                        <FilterIcon id="filterApplied" />
                      </Badge>
                    ) : (
                      <FilterIcon id="filter" />
                    )}
                  </Box>
                </Grid>
              )}
            </>
          )}
        </Grid>
      </Box>
      {/* Skeleton Loader */}
      <Box sx={attendanceCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(overAllStatsData) &&
        overAllStatsData?.length > 0 && (
          <Box>
            {totalAttendanceStatsDataCount && (
              <Typography
                sx={{
                  fontWeight: '400',
                  lineHeight: 1.5,
                  color: 'text.secondary',
                  fontSize: '12px',
                  pb: 1,
                  pl: 0.5,
                }}
              >
                {totalAttendanceStatsDataCount > 1
                  ? `${totalAttendanceStatsDataCount} attendances`
                  : `${totalAttendanceStatsDataCount} attendance`}
              </Typography>
            )}
            {overAllStatsData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <WorksheetListCard
                  cardView
                  name={data?.userName ?? ''}
                  imageURL={data?.profilePicture ?? ''}
                  description={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.companyName
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? data?.locationName
                        : checkRolePermission(
                              'locationManager',
                              authTokenData?.roles,
                            )
                          ? data?.branchName
                          : checkRolePermission(
                                'branchManager_employee',
                                authTokenData?.roles,
                              )
                            ? convertSecsToHours(data?.totalWorkingHoursInSecs)
                            : ''
                  }
                  descriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'company'
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? 'location'
                        : checkRolePermission(
                              'locationManager',
                              authTokenData?.roles,
                            )
                          ? 'branch'
                          : checkRolePermission(
                                'branchManager_employee',
                                authTokenData?.roles,
                              )
                            ? 'worksheetTime'
                            : ''
                  }
                  secondDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.locationName
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? data?.branchName
                        : checkRolePermission(
                              'locationManager',
                              authTokenData?.roles,
                            )
                          ? convertSecsToHours(data?.totalWorkingHoursInSecs)
                          : checkRolePermission(
                                'branchManager_employee',
                                authTokenData?.roles,
                              ) && data?.userProfileRoleData?.includes(6)
                            ? numberToRupeeFormat(data?.totalAmountSum)
                            : ''
                  }
                  secondDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'location'
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? 'branch'
                        : checkRolePermission(
                              'locationManager',
                              authTokenData?.roles,
                            )
                          ? 'worksheetTime'
                          : checkRolePermission(
                                'branchManager_employee',
                                authTokenData?.roles,
                              )
                            ? 'amount'
                            : ''
                  }
                  thirdDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.branchName
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? convertSecsToHours(data?.totalWorkingHoursInSecs)
                        : checkRolePermission(
                              'locationManager',
                              authTokenData?.roles,
                            )
                          ? convertSecsToHours(data?.worksheetTimeInSecs)
                          : ''
                  }
                  thirdDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'branch'
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? 'worksheetTime'
                        : checkRolePermission(
                              'locationManager',
                              authTokenData?.roles,
                            )
                          ? 'amount'
                          : ''
                  }
                  fourthDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? convertSecsToHours(data?.totalWorkingHoursInSecs)
                      : checkRolePermission('admin', authTokenData?.roles) &&
                          data?.userProfileRoleData?.includes(6)
                        ? numberToRupeeFormat(data?.totalAmountSum)
                        : ''
                  }
                  fourthDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'worksheetTime'
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? 'amount'
                        : ''
                  }
                  objectData={data}
                  loading={loading}
                  attendancePage
                  roleWiseView={
                    data?.userProfileRoleData?.length > 0 ? true : false
                  }
                  setViewData={setViewData}
                  roleWiswView={roleWiswView}
                />
              </Box>
            ))}

            {totalAttendanceStatsDataCount > 0 &&
            totalAttendanceStatsDataCount > overAllStatsData?.length ? (
              <LoadMoreComponent
                label="Show more attendances..."
                onShowMoreClick={onShowMoreClick}
                loading={loading}
              />
            ) : (
              <></>
            )}
          </Box>
        )}

      {loading === false &&
        loading !== null &&
        Array.isArray(overAllStatsData) &&
        overAllStatsData?.length === 0 && (
          <EmptyState
            IconRequired={<AttendanceEmptyStateIcon />}
            emptyStateStyle={{ mt: 2 }}
            mainHead={
              'No attendance were found with the current date filter or search or filter data.'
            }
          />
        )}

      <FilterDrawer
        onCancel={clearFilterDataFns}
        onApply={onApplyFilter}
        filterShow={filterShow}
        filters={filters}
        handleClickFnc={handleClickFunction}
      />

      {/* VIEW ATTENDANCE STATS DATA ROLE WISE DRAWER */}
      <Drawer
        show={statsRolerawerOpen}
        header={'Role-Based Attendance Data'}
        drawerRightClose
        onCloseDrawer={() => onCancel()}
        headerStyle={{
          fontSize: '16px',
          fontWeight: 600,
          // textTransform: 'capitalize',
          textAlign: 'left',
        }}
        rootStyle={attendanceCardList_style.drawerSx}
        closeStyle={{
          height: '16px',
          width: '14px',
          mr: 0.8,
        }}
        height={'auto'}
        childrenStyle={{ pb: 0, mb: 0, p: 1 }}
      >
        <Box py={0.5} px={1} pb={1.5}>
          {overAllStatsDataRoleWise.map((data, i) => (
            <Box key={i} pb={1.5}>
              <AttendanceRoleWiseStatsCard
                name={data?.roleName ?? ''}
                description={convertSecsToHours(data?.totalWorkingHours)}
                secondDescription={
                  data?.roleId === 6
                    ? numberToRupeeFormat(data?.totalAmountSum)
                    : ''
                }
                secondDescriptionIconName={data?.roleId === 6 ? 'amount' : ''}
              />
            </Box>
          ))}
        </Box>
      </Drawer>
    </Box>
  );
}

export { AttendanceCardList };
