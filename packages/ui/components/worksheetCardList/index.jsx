import { Badge, Box, Grid, Typography } from '@mui/material';
import { useMaster } from '@petroleum/store/master';
import { useWorksheet } from '@petroleum/store/worksheet';
import {
  checkRolePermission,
  convertSecsToHours,
  localStorageKeys,
  numberToRupeeFormat,
  parseJwt
} from '@petroleum/utils';
import { useDebounceFn } from 'ahooks';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { getDateFormatToString } from '../../../dayjs';
import {
  CloseIcon,
  FilterIcon,
  Input,
  SearchIcon,
  WorksheetEmptyState
} from '../../atoms';
import { DateRangePicker } from '../../atoms/datePicker';
import { DeleteNotificationPopup } from '../deleteNotificationPopup';
import { EmptyState } from '../emptyState';
import { FilterDrawer } from '../filterDrawer';
import { LoadMoreComponent } from '../loadMoreComponent';
import { SkeletonCard } from '../skeletonCard';
import { WorksheetListCard } from '../worksheetListCard';
import { worksheetCardList_style } from './style';

function WorksheetCardList(props) {
  const { className = '', rootStyle = {}, editClick, ...rest } = props;

  const [alertOpen, setAlertOpen] = useState();
  const [filterShow, setFilterShow] = useState(false);

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const {
    worksheetState,
    loading,
    deleteLoading,
    updateWorksheetData,
    getWorksheetData,
    deleteWorksheet,
    clearWorksheetDummyFilterData,
  } = useWorksheet();

  const {
    worksheetData,
    totalWorksheetDataCount,
    offset,
    limit,
    search,
    deleteWorksheetData,
    dummyFilterCompanyId,
    filterCompanyId,
    dummyFilterLocationId,
    filterLocationId,
    dummyFilterBranchId,
    filterBranchId,
    dummyFilterEmployeeId,
    filterEmployeeId,
    startDate,
    endDate,
    statusId,
  } = worksheetState;
  const { worksheetId } = deleteWorksheetData;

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
    workSheetStatusMasterData,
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
        : checkRolePermission('brnachManager', authTokenData?.roles)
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
    editClick(value?.id);
  };

  const setDeleteData = async (value) => {
    await updateWorksheetData('deleteWorksheetData', {
      worksheetId: value?.id ?? '',
    });
    setAlertOpen(true);
  };

  // Delete modal close function
  const onClose = () => {
    setAlertOpen(false);
    updateWorksheetData('deleteWorksheetData', {
      worksheetId: '',
    });
  };

  // Delete Worksheet function
  const deleteClick = async () => {
    const resCode = await deleteWorksheet(worksheetId);

    if (resCode === 200) {
      const getResCode = await getWorksheetData(
        offset ?? 0,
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
        startDate ?? '',
        endDate ?? '',
        statusId ?? 0,
        false,
      );
      if (getResCode === 200) {
        onClose();
      }
    }
  };

  const handleSearchClear = async () => {
    await getWorksheetData(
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
      startDate ?? '',
      endDate ?? '',
      statusId ?? 0,
      false,
    );
  };

  // SEARCH WORKSHEET FUNCTION
  const setOnSearchFnc = async (value) => {
    updateWorksheetData('search', value);
    if (value?.length === 0) {
      // Cancel the debounced search when clearing the input
      cancelDebouncedSearch();
      await getWorksheetData(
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
        startDate ?? '',
        endDate ?? '',
        statusId ?? 0,
        false,
      );
    } else {
      debouncedSearch(value);
    }
  };

  // Debounced search function using ahooks
  const { run: debouncedSearch, cancel: cancelDebouncedSearch } = useDebounceFn(
    async (value) => {
      await getWorksheetData(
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
        startDate ?? '',
        endDate ?? '',
        statusId ?? 0,
        false,
      );
    },
    { wait: 1000 },
  );

  // FILTER - DRAWER OPEN
  const handleDrawerOpen = async () => {
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      // GET COMPANY MASTER DATA
      await getCompanyMasterData();

      // SET DATA FROM filterCompanyId TO dummyFilterCompanyId
      updateWorksheetData('dummyFilterCompanyId', filterCompanyId);

      // CALL getLocationMasterData IF filterCompanyId EXISTING
      filterCompanyId
        ? await getLocationMasterData(filterCompanyId)
        : // ELSE INITIALSE THE locationMasterData DATA
          updateMasterState('locationMasterData', []);

      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updateWorksheetData('dummyFilterLocationId', filterLocationId);

      // CALL getBranchMasterData IF filterCompanyId & filterLocationId EXISTING
      filterCompanyId && filterLocationId
        ? await getBranchMasterData(filterCompanyId, filterLocationId)
        : // ELSE INITIALSE THE branchMasterData DATA
          updateMasterState('branchMasterData', []);

      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateWorksheetData('dummyFilterBranchId', filterBranchId);

      // CALL getEmployeeMasterData IF filterBranchId EXISTING
      filterBranchId
        ? await getEmployeeMasterData(filterBranchId)
        : // ELSE INITIALSE THE employeeMasterData DATA
          updateMasterState('employeeMasterData', []);

      // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
      updateWorksheetData('dummyFilterEmployeeId', filterEmployeeId);
    } else if (checkRolePermission('admin', authTokenData?.roles)) {
      // CALL getLocationMasterData
      await getLocationMasterData(authTokenData?.companyId);
      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updateWorksheetData('dummyFilterLocationId', filterLocationId);

      // CALL getBranchMasterData IF filterLocationId EXISTING
      authTokenData?.companyId && filterLocationId
        ? await getBranchMasterData(authTokenData?.companyId, filterLocationId)
        : // ELSE INITIALSE THEbranchMasterData DATA
          updateMasterState('branchMasterData', []);

      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateWorksheetData('dummyFilterBranchId', filterBranchId);

      // CALL getEmployeeMasterData IF filterBranchId EXISTING
      filterBranchId
        ? await getEmployeeMasterData(filterBranchId)
        : // ELSE INITIALSE THE employeeMasterData DATA
          updateMasterState('employeeMasterData', []);

      // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
      updateWorksheetData('dummyFilterEmployeeId', filterEmployeeId);
    } else if (checkRolePermission('locationManager', authTokenData?.roles)) {
      // CALL getBranchMasterData
      await getBranchMasterData(
        authTokenData?.companyId,
        authTokenData?.locationId,
      );
      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateWorksheetData('dummyFilterBranchId', filterBranchId);

      // CALL getEmployeeMasterData IF filterBranchId EXISTING
      filterBranchId
        ? await getEmployeeMasterData(filterBranchId)
        : // ELSE INITIALSE THE employeeMasterData DATA
          updateMasterState('employeeMasterData', []);

      // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
      updateWorksheetData('dummyFilterEmployeeId', filterEmployeeId);
    } else if (checkRolePermission('branchManager', authTokenData?.roles)) {
      // CALL getEmployeeMasterData

      await getEmployeeMasterData(authTokenData?.branchId);

      // SET DATA FROM filterEmployeeId TO dummyFilterEmployeeId
      updateWorksheetData('dummyFilterEmployeeId', filterEmployeeId);
    }

    setFilterShow(true);
  };

  const clearFilterDataFns = async (type) => {
    setFilterShow(false);
    if (type === 'reset') {
      const resCode = await getWorksheetData(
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
        startDate ?? '',
        endDate ?? '',
        statusId ?? 0,
        false,
      );
    } else {
      clearWorksheetDummyFilterData('all');
    }
  };

  const onApplyFilter = async () => {
    setFilterShow(false);
    await getWorksheetData(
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
      startDate ?? '',
      endDate ?? '',
      statusId ?? 0,
      false,
    );
  };

  const onStatusFilter = async (value) => {
    await updateWorksheetData('statusId', value);
    await getWorksheetData(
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
      startDate ?? '',
      endDate ?? '',
      value ?? 0,
      false,
    );
  };

  const onDateFilter = async (type, value) => {
    if (type === 'startDate') {
      await getWorksheetData(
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
        value ?? '',
        endDate ?? '',
        statusId ?? 0,
        false,
      );
    } else if (type === 'endDate') {
      if (new Date(startDate) > value) {
        updateWorksheetData('endDate', endDate);
        return toast.error('The end date must be later than the start date.');
      } else {
        await getWorksheetData(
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
          startDate ?? '',
          value ?? '',
          statusId ?? 0,
          false,
        );
      }
    }
  };

  // FILTER - HANDLE CLICK FUNCTION
  const handleClickFunction = async (type, value) => {
    if (type === 'dummyFilterCompanyId' && value) {
      dummyFilterLocationId && updateWorksheetData('dummyFilterLocationId', '');

      dummyFilterBranchId && updateWorksheetData('dummyFilterBranchId', '');

      dummyFilterEmployeeId && updateWorksheetData('dummyFilterEmployeeId', '');

      locationMasterData && updateMasterState('locationMasterData', []);
      branchMasterData && updateMasterState('branchMasterData', []);
      employeeMasterData && updateMasterState('employeeMasterData', []);
      await getLocationMasterData(value);
    } else if (type === 'dummyFilterLocationId' && value) {
      dummyFilterBranchId && updateWorksheetData('dummyFilterBranchId', '');

      dummyFilterEmployeeId && updateWorksheetData('dummyFilterEmployeeId', '');

      branchMasterData && updateMasterState('branchMasterData', []);
      employeeMasterData && updateMasterState('employeeMasterData', []);
      await getBranchMasterData(dummyFilterCompanyId, value);
    } else if (type === 'dummyFilterBranchId' && value) {
      dummyFilterEmployeeId && updateWorksheetData('dummyFilterEmployeeId', '');

      employeeMasterData && updateMasterState('employeeMasterData', []);
      await getEmployeeMasterData(value);
    }

    updateWorksheetData(type, value);
  };

  const onShowMoreClick = async () => {
    await getWorksheetData(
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
      startDate ?? '',
      endDate ?? '',
      statusId ?? 0,
      true,
    );
  };

  return (
    <Box
      sx={{
        ...worksheetCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}
      <Box>
        <Grid container columnSpacing={2} spacing={1.5} alignItems="center">
          <Grid item xs={12} sx={{ paddingTop: '16px' }}>
            <Box sx={worksheetCardList_style.suggestionSx}>
              {workSheetStatusMasterData &&
                workSheetStatusMasterData.map((val, i) => (
                  <Box
                    id={val?.value}
                    key={i}
                    sx={{
                      ...worksheetCardList_style.boxSx,
                      fontSize: '10px',
                      borderColor:
                        statusId === val?.value ? 'primary.main' : 'grey.400',
                      backgroundColor:
                        statusId === val?.value
                          ? 'primary.main'
                          : 'common.white',
                      color:
                        statusId === val?.value
                          ? 'common.white'
                          : 'common.black300',
                      fontWeight: 500,
                      padding: '6px 10px',
                    }}
                    onClick={() => onStatusFilter(val?.value)}
                  >
                    {val?.label}
                  </Box>
                ))}
            </Box>
          </Grid>

          <Grid item xs={6}>
            <Box sx={worksheetCardList_style.date}>
              <DateRangePicker
                dateFormat="dd-MM-yyyy"
                startDate={startDate ? new Date(startDate) : ''}
                onChange={(value) => onDateFilter('startDate', value)}
                maxDate={new Date()}
                showYearDropdown
                showMonthDropdown
              />
            </Box>
          </Grid>

          <Grid item xs={6}>
            <Box sx={worksheetCardList_style.date}>
              <DateRangePicker
                dateFormat="dd-MM-yyyy"
                startDate={endDate ? new Date(endDate) : ''}
                onChange={(value) => onDateFilter('endDate', value)}
                maxDate={new Date()}
                showYearDropdown
                showMonthDropdown
              />
            </Box>
          </Grid>

          {checkRolePermission(
            'superAdmin_admin_locationManager_branchManager',
            authTokenData?.roles,
          ) ? (
            <>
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
                <Input
                  id="search"
                  placeholder={'Search by employee name or mobile'}
                  textFieldStyle={worksheetCardList_style.searchFiledSx}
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
                'superAdmin_admin_locationManager',
                authTokenData?.roles,
              ) && (
                <Grid item xs={2}>
                  <Box
                    sx={worksheetCardList_style.filterBoxSx}
                    display="flex"
                    justifyContent="center"
                    onClick={() => handleDrawerOpen()}
                  >
                    {(checkRolePermission('superAdmin', authTokenData?.roles) &&
                      (filterCompanyId?.length === 0 ||
                        filterLocationId?.length === 0 ||
                        filterBranchId?.length === 0)) ||
                    (checkRolePermission('admin', authTokenData?.roles) &&
                      (filterLocationId?.length === 0 ||
                        filterBranchId?.length === 0)) ||
                    (checkRolePermission(
                      'locationManager',
                      authTokenData?.roles,
                    ) &&
                      filterBranchId?.length === 0) ||
                    checkRolePermission(
                      'branchManager',
                      authTokenData?.roles,
                    ) ? (
                      <FilterIcon id="filter" />
                    ) : (
                      <Badge color="primary" badgeContent=" " variant="dot">
                        <FilterIcon id="filterApplied" />
                      </Badge>
                    )}
                  </Box>
                </Grid>
              )}
            </>
          ) : null}
        </Grid>
      </Box>
      {/* Skeleton Loader */}
      <Box sx={worksheetCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(worksheetData) &&
        worksheetData?.length > 0 && (
          <Box>
            {totalWorksheetDataCount && (
              <Typography
                sx={{
                  fontWeight: '400',
                  lineHeight: 1.5,
                  color: 'text.secondary',
                  fontSize: '12px',
                  py: 1,
                  pl: 0.5,
                }}
              >
                {totalWorksheetDataCount > 1
                  ? `${totalWorksheetDataCount} worksheets`
                  : `${totalWorksheetDataCount} worksheet`}
              </Typography>
            )}
            {worksheetData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <WorksheetListCard
                  worksheetPage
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
                            ? data?.worksheetDate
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
                            ? 'worksheetDate'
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
                          ? data?.worksheetDate
                          : checkRolePermission(
                                'branchManager_employee',
                                authTokenData?.roles,
                              )
                            ? convertSecsToHours(data?.worksheetTimeInSecs)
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
                          ? 'worksheetDate'
                          : checkRolePermission(
                                'branchManager_employee',
                                authTokenData?.roles,
                              )
                            ? 'worksheetTime'
                            : ''
                  }
                  thirdDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.branchName
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? data?.worksheetDate
                        : checkRolePermission(
                              'locationManager',
                              authTokenData?.roles,
                            )
                          ? convertSecsToHours(data?.worksheetTimeInSecs)
                          : checkRolePermission(
                                'branchManager_employee',
                                authTokenData?.roles,
                              )
                            ? data?.roleName
                            : ''
                  }
                  thirdDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'branch'
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? 'worksheetDate'
                        : checkRolePermission(
                              'locationManager',
                              authTokenData?.roles,
                            )
                          ? 'worksheetTime'
                          : checkRolePermission(
                                'branchManager_employee',
                                authTokenData?.roles,
                              )
                            ? 'role'
                            : ''
                  }
                  fourthDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.worksheetDate
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? convertSecsToHours(data?.worksheetTimeInSecs)
                        : checkRolePermission(
                              'locationManager',
                              authTokenData?.roles,
                            )
                          ? data?.roleName
                          : checkRolePermission(
                                'branchManager_employee',
                                authTokenData?.roles,
                              ) && data?.roleId === 6
                            ? numberToRupeeFormat(data?.totalAmount)
                            : ''
                  }
                  fourthDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'worksheetDate'
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? 'worksheetTime'
                        : checkRolePermission(
                              'locationManager',
                              authTokenData?.roles,
                            )
                          ? 'role'
                          : checkRolePermission(
                                'branchManager_employee',
                                authTokenData?.roles,
                              ) && data?.roleId === 6
                            ? 'amount'
                            : ''
                  }
                  createdDate={
                    data?.createdAt
                      ? getDateFormatToString(data?.createdAt, 'lll')
                      : ''
                  }
                  updatedDate={
                    data?.updatedAt
                      ? getDateFormatToString(data?.updatedAt, 'lll')
                      : ''
                  }
                  status={data?.worksheetStatusName}
                  objectData={data}
                  loading={loading}
                  setViewData={setViewData}
                  setDeleteData={setDeleteData}
                  customCSSBg={
                    data?.worksheetStatus === 1
                      ? { bgcolor: 'orangeTints.200', borderRadius: 2 }
                      : data?.worksheetStatus === 2
                        ? { bgcolor: 'yellow.200', borderRadius: 2 }
                        : data?.worksheetStatus === 3
                          ? { bgcolor: 'green.200', borderRadius: 2 }
                          : data?.worksheetStatus === 4
                            ? { bgcolor: 'error.200', borderRadius: 2 }
                            : false
                  }
                  customCSSText={
                    data?.worksheetStatus === 1
                      ? '#fff'
                      : data?.worksheetStatus === 2
                        ? '#fff'
                        : data?.worksheetStatus === 3
                          ? '#fff'
                          : data?.worksheetStatus === 4
                            ? '#fff'
                            : false
                  }
                />
              </Box>
            ))}

            {totalWorksheetDataCount > 0 &&
            totalWorksheetDataCount > worksheetData?.length ? (
              <LoadMoreComponent
                label="Show more worksheets..."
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
        Array.isArray(worksheetData) &&
        worksheetData?.length === 0 && (
          <EmptyState
            IconRequired={<WorksheetEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No worksheet were found with the current search or filter."
          />
        )}

      <DeleteNotificationPopup
        open={alertOpen}
        subTitleStyle={{
          fontWeight: 500,
        }}
        loading={deleteLoading}
        subTitle={`Are you sure, You want delete this worksheet?`}
        acceptButtonName="Delete"
        declineButtonName="Cancel"
        notifyBtnStyletwo={{
          bgcolor: 'primary.lighter',
          color: 'primary.main',
          '&:hover': {
            bgcolor: 'primary.lighter',
          },
        }}
        notifyBtnStyle={{
          bgcolor: 'primary.main',
          color: 'common.white',
        }}
        onDecline={onClose}
        onAccpet={deleteClick}
      />
      <FilterDrawer
        onCancel={clearFilterDataFns}
        onApply={onApplyFilter}
        filterShow={filterShow}
        filters={filters}
        handleClickFnc={handleClickFunction}
        height="60vh"
      />
    </Box>
  );
}

export { WorksheetCardList };

