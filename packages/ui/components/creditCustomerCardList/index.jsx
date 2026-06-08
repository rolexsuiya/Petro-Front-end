import { Badge, Box, Grid, Typography } from '@mui/material';
import { useCreditCustomer } from '@petroleum/store/creditCustomer';
import { useMaster } from '@petroleum/store/master';
import {
  checkRolePermission,
  getDueStatusInDays,
  getDueStatusInWords,
  localStorageKeys,
  numberToRupeeFormat,
  parseJwt
} from '@petroleum/utils';
import { useDebounceFn } from 'ahooks';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDateFormatToString } from '../../../dayjs';
import {
  CloseIcon,
  CreditCustomerEmptyState,
  FilterIcon,
  Input,
  SearchIcon
} from '../../atoms';
import { CreditCustomerListCard } from '../creditCustomerListCard';
import { EmptyState } from '../emptyState';
import { FilterDrawer } from '../filterDrawer';
import { LoadMoreComponent } from '../loadMoreComponent';
import { SkeletonCard } from '../skeletonCard';
import { creditCustomerCardList_style } from './style';

function CreditCustomerCardList(props) {
  const { className = '', rootStyle = {}, editClick, ...rest } = props;
  const navigate = useNavigate();

  const [filterShow, setFilterShow] = useState(false);

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const {
    creditCustomerState,
    loading,
    getCreditCustomerData,
    clearCreditCustomerDummyFilterData,
    updateCreditCustomerData,
    creditCustomerStatusChange,
    clearCreditCustomerData,
  } = useCreditCustomer();

  const {
    creditCustomerData,
    totalCreditCustomerDataCount,
    offset,
    limit,
    search,
    dummyFilterCompanyId,
    filterCompanyId,
    dummyFilterLocationId,
    filterLocationId,
    dummyFilterBranchId,
    filterBranchId,
    statusId,
  } = creditCustomerState;

  const {
    getCompanyMasterData,
    getLocationMasterData,
    getBranchMasterData,
    masterState,
    updateMasterState,
  } = useMaster();
  const {
    companyMasterData,
    locationMasterData,
    branchMasterData,
    creditCustomerStatusMasterData,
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
          ]
        : [];

  const setEditData = async (value, type) => {
    if (type === 'edit') {
      await clearCreditCustomerData();
      navigate(`/edit/creditCustomer/${value}`);
    } else if (type === 'transaction') {
      await clearCreditCustomerData();
      navigate(`/creditCustomer/${value}/creditTransaction`);
    }
  };

  const handleSearchClear = async () => {
    await getCreditCustomerData(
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
      statusId ?? 1,
      false,
    );
  };

  // SEARCH CREDIT CUSTOMER FUNCTION
  const setOnSearchFnc = async (value) => {
    updateCreditCustomerData('search', value);
    if (value?.length === 0) {
      // Cancel the debounced search when clearing the input
      cancelDebouncedSearch();
      await getCreditCustomerData(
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
        statusId ?? 1,
        false,
      );
    } else {
      debouncedSearch(value);
    }
  };

  // Debounced search function using ahooks
  const { run: debouncedSearch, cancel: cancelDebouncedSearch } = useDebounceFn(
    async (value) => {
      await getCreditCustomerData(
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
        statusId ?? 1,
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
      updateCreditCustomerData('dummyFilterCompanyId', filterCompanyId);

      // CALL getLocationMasterData IF filterCompanyId EXISTING
      filterCompanyId
        ? await getLocationMasterData(filterCompanyId)
        : // ELSE INITIALSE THE locationMasterData DATA
          updateMasterState('locationMasterData', []);

      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updateCreditCustomerData('dummyFilterLocationId', filterLocationId);

      // CALL getBranchMasterData IF filterCompanyId & filterLocationId EXISTING
      filterCompanyId && filterLocationId
        ? await getBranchMasterData(filterCompanyId, filterLocationId)
        : // ELSE INITIALSE THE branchMasterData DATA
          updateMasterState('branchMasterData', []);

      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateCreditCustomerData('dummyFilterBranchId', filterBranchId);
    } else if (checkRolePermission('admin', authTokenData?.roles)) {
      // CALL getLocationMasterData
      await getLocationMasterData(authTokenData?.companyId);
      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updateCreditCustomerData('dummyFilterLocationId', filterLocationId);

      // CALL getBranchMasterData IF filterLocationId EXISTING
      authTokenData?.companyId && filterLocationId
        ? await getBranchMasterData(authTokenData?.companyId, filterLocationId)
        : // ELSE INITIALSE THEbranchMasterData DATA
          updateMasterState('branchMasterData', []);

      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateCreditCustomerData('dummyFilterBranchId', filterBranchId);
    } else if (checkRolePermission('locationManager', authTokenData?.roles)) {
      // CALL getBranchMasterData
      await getBranchMasterData(
        authTokenData?.companyId,
        authTokenData?.locationId,
      );
      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateCreditCustomerData('dummyFilterBranchId', filterBranchId);
    }
    setFilterShow(true);
  };

  const clearFilterDataFns = async (type) => {
    setFilterShow(false);
    if (type === 'reset') {
      await getCreditCustomerData(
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
        statusId ?? 1,
        false,
      );
    } else {
      clearCreditCustomerDummyFilterData('all');
    }
  };

  const onApplyFilter = async () => {
    setFilterShow(false);
    await getCreditCustomerData(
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
      statusId ?? 1,
      false,
    );
  };

  const onStatusFilter = async (value) => {
    await updateCreditCustomerData('statusId', value);
    await getCreditCustomerData(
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
      value ?? 1,
      false,
    );
  };

  // FILTER - HANDLE CLICK FUNCTION
  const handleClickFunction = async (type, value) => {
    if (type === 'dummyFilterCompanyId' && value) {
      dummyFilterLocationId &&
        updateCreditCustomerData('dummyFilterLocationId', '');

      dummyFilterBranchId &&
        updateCreditCustomerData('dummyFilterBranchId', '');

      locationMasterData && updateMasterState('locationMasterData', []);
      branchMasterData && updateMasterState('branchMasterData', []);
      await getLocationMasterData(value);
    } else if (type === 'dummyFilterLocationId' && value) {
      dummyFilterBranchId &&
        updateCreditCustomerData('dummyFilterBranchId', '');

      branchMasterData && updateMasterState('branchMasterData', []);
      await getBranchMasterData(dummyFilterCompanyId, value);
    }

    updateCreditCustomerData(type, value);
  };

  const onShowMoreClick = async () => {
    await getCreditCustomerData(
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
      statusId ?? 1,
      true,
    );
  };

  // Status change function
  const setStatusChangeData = async (data, typeId) => {
    const resCode = await creditCustomerStatusChange(data?.id, typeId ?? 1);
    if (resCode === 200) {
      await getCreditCustomerData(
        offset,
        limit,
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
        statusId ?? 1,
        false,
      );
    }
  };

  return (
    <Box
      sx={{
        ...creditCustomerCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}
      <Box>
        <Grid container columnSpacing={2} spacing={1.5} alignItems="center">
          <Grid item xs={12} sx={{ paddingTop: '16px' }}>
            <Box sx={creditCustomerCardList_style.suggestionSx}>
              {creditCustomerStatusMasterData &&
                creditCustomerStatusMasterData.map((val, i) => (
                  <Box
                    id={val?.value}
                    key={i}
                    sx={{
                      ...creditCustomerCardList_style.boxSx,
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
                  placeholder={'Search by customer name or mobile'}
                  textFieldStyle={creditCustomerCardList_style.searchFiledSx}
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
                    sx={creditCustomerCardList_style.filterBoxSx}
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
      <Box sx={creditCustomerCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        creditCustomerData?.length > 0 && (
          <Box>
            {totalCreditCustomerDataCount && (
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
                {totalCreditCustomerDataCount > 1
                  ? `${totalCreditCustomerDataCount} credit customers`
                  : `${totalCreditCustomerDataCount} credit customer`}
              </Typography>
            )}
            {creditCustomerData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <CreditCustomerListCard
                  setStatusChangeData={setStatusChangeData}
                  setEditData={setEditData}
                  name={data?.name ?? ''}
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
                                'branchManager',
                                authTokenData?.roles,
                              )
                            ? // ? data?.creditLimit
                              `${numberToRupeeFormat(data?.creditLimit)} (CL)`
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
                                'branchManager',
                                authTokenData?.roles,
                              )
                            ? 'creditLimit'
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
                          ? // ? data?.creditLimit
                            `${numberToRupeeFormat(data?.creditLimit)} (CL)`
                          : checkRolePermission(
                                'branchManager',
                                authTokenData?.roles,
                              )
                            ? data?.dueDate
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
                          ? 'creditLimit'
                          : checkRolePermission(
                                'branchManager',
                                authTokenData?.roles,
                              )
                            ? 'dueDate'
                            : ''
                  }
                  thirdDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.branchName
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? // ? data?.creditLimit
                          `${numberToRupeeFormat(data?.creditLimit)} (CL)`
                        : checkRolePermission(
                              'locationManager',
                              authTokenData?.roles,
                            )
                          ? data?.dueDate
                          : checkRolePermission(
                                'branchManager',
                                authTokenData?.roles,
                              )
                            ? `${data?.countryCode} ${data?.mobileNumber}`
                            : ''
                  }
                  thirdDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'branch'
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? 'creditLimit'
                        : checkRolePermission(
                              'locationManager',
                              authTokenData?.roles,
                            )
                          ? 'dueDate'
                          : checkRolePermission(
                                'branchManager',
                                authTokenData?.roles,
                              )
                            ? 'mobile'
                            : ''
                  }
                  fourthDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? // ? data?.creditLimit
                        `${numberToRupeeFormat(data?.creditLimit)} (CL)`
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? data?.dueDate
                        : checkRolePermission(
                              'locationManager',
                              authTokenData?.roles,
                            )
                          ? `${data?.countryCode} ${data?.mobileNumber}`
                          : checkRolePermission(
                                'branchManager',
                                authTokenData?.roles,
                              ) && data?.accountStatusId === 1
                            ? getDueStatusInWords(data?.dueDate)
                            : ''
                  }
                  fourthDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'creditLimit'
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? 'dueDate'
                        : checkRolePermission(
                              'locationManager',
                              authTokenData?.roles,
                            )
                          ? 'mobile'
                          : checkRolePermission(
                                'branchManager',
                                authTokenData?.roles,
                              ) && data?.accountStatusId === 1
                            ? 'dueIn'
                            : ''
                  }
                  createdDate={
                    data?.createdAt
                      ? getDateFormatToString(data?.createdAt, 'lll')
                      : ''
                  }
                  status={data?.accountStatusName}
                  objectData={data}
                  loading={loading}
                  customCSSBgOverDue={
                    getDueStatusInDays(data?.dueDate) === 0
                      ? { bgcolor: 'orangeTints.200', borderRadius: 2 }
                      : getDueStatusInDays(data?.dueDate) > 1
                        ? { bgcolor: 'green.200', borderRadius: 2 }
                        : getDueStatusInDays(data?.dueDate) < 1
                          ? { bgcolor: 'error.200', borderRadius: 2 }
                          : false
                  }
                  customCSSBg={
                    data?.accountStatusId === 1
                      ? { bgcolor: 'green.200', borderRadius: 2 }
                      : data?.accountStatusId === 2
                        ? { bgcolor: 'orangeTints.200', borderRadius: 2 }
                        : data?.accountStatusId === 3
                          ? { bgcolor: 'error.200', borderRadius: 2 }
                          : false
                  }
                  customCSSText={'#fff'}
                  options={
                    checkRolePermission(
                      'superAdmin_admin_locationManager',
                      authTokenData?.roles,
                    )
                      ? data?.accountStatusId === 1
                        ? ['Edit', 'Mark_as_inactive', 'Mark_as_suspected']
                        : data?.accountStatusId === 2
                          ? ['Mark_as_active', 'Mark_as_suspected']
                          : data?.accountStatusId === 3
                            ? ['Mark_as_active', 'Mark_as_inactive']
                            : []
                      : checkRolePermission(
                            'branchManager',
                            authTokenData?.roles,
                          )
                        ? data?.accountStatusId === 1
                          ? [
                              'Transaction',
                              'Edit',
                              'Mark_as_inactive',
                              'Mark_as_suspected',
                            ]
                          : data?.accountStatusId === 2
                            ? ['Mark_as_active', 'Mark_as_suspected']
                            : data?.accountStatusId === 3
                              ? ['Mark_as_active', 'Mark_as_inactive']
                              : []
                        : []
                  }
                />
              </Box>
            ))}

            {totalCreditCustomerDataCount > 0 &&
            totalCreditCustomerDataCount > creditCustomerData?.length ? (
              <LoadMoreComponent
                label="Show more credit customers..."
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
        creditCustomerData?.length === 0 && (
          <EmptyState
            IconRequired={<CreditCustomerEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No credit customer were found with the current search or filter."
          />
        )}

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

export { CreditCustomerCardList };

