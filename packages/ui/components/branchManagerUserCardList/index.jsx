import { Badge, Box, Grid, Typography } from '@mui/material';
import { useBranchManagerUser } from '@petroleum/store/branchManagerUser';
import { useMaster } from '@petroleum/store/master';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useDebounceFn } from 'ahooks';
import { useState } from 'react';
import { getDateFormatToString } from '../../../dayjs';
import {
  BranchManagerEmptyState,
  BranchManagerWithSearchEmptyState,
  CloseIcon,
  FilterIcon,
  Input,
  SearchIcon,
} from '../../atoms';
import { DeleteNotificationPopup } from '../deleteNotificationPopup';
import { EmptyState } from '../emptyState';
import { FilterDrawer } from '../filterDrawer';
import { ListCard } from '../listCard';
import { LoadMoreComponent } from '../loadMoreComponent';
import { SkeletonCard } from '../skeletonCard';
import { branchManagerUserCardList_style } from './style';

function BranchManagerUserCardList(props) {
  const { className = '', rootStyle = {}, editClick, ...rest } = props;

  const [alertOpen, setAlertOpen] = useState();
  const [filterShow, setFilterShow] = useState(false);

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const {
    branchManagerUserState,
    loading,
    deleteLoading,
    updateBranchManagerUserData,
    getBranchManagerUserData,
    deleteBranchManagerUser,
    branchManagerUserStatusChange,
    clearBranchManagerUserDummyFilterData,
  } = useBranchManagerUser();

  const {
    branchManagerUserData,
    totalBranchManagerUserDataCount,
    offset,
    limit,
    search,
    deleteBranchManagerUserData,
    dummyFilterCompanyId,
    dummyFilterLocationId,
    dummyFilterBranchId,
    filterCompanyId,
    filterLocationId,
    filterBranchId,
  } = branchManagerUserState;

  const { branchManagerUserName, branchManagerUserId } =
    deleteBranchManagerUserData;

  const {
    getCompanyMasterData,
    getLocationMasterData,
    getBranchMasterData,
    masterState,
    updateMasterState,
  } = useMaster();
  const { companyMasterData, locationMasterData, branchMasterData } =
    masterState;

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

  const setEditData = async (value) => {
    editClick(value?.id);
  };

  // Status change function
  const setStatusChangeData = async (data) => {
    const resCode = await branchManagerUserStatusChange(
      data?.id,
      data?.statusId === 1 ? 2 : 1,
    );
    if (resCode === 200) {
      const copyBranchManagerUserData = JSON.parse(
        JSON.stringify(branchManagerUserData),
      );
      let index = branchManagerUserData.findIndex(
        (val) => val?.id === data?.id,
      );
      if (index > -1) {
        copyBranchManagerUserData[index].statusId =
          data?.statusId === 1 ? 2 : 1;
        copyBranchManagerUserData[index].statusName =
          data?.statusId === 1 ? 'In Active' : 'Active';
        updateBranchManagerUserData(
          'branchManagerUserData',
          copyBranchManagerUserData,
        );
      }
    }
  };

  const setDeleteData = async (value) => {
    await updateBranchManagerUserData('deleteBranchManagerUserData', {
      branchManagerUserName: value?.name ?? '',
      branchManagerUserId: value?.id ?? '',
    });
    setAlertOpen(true);
  };

  // Delete modal close function
  const onClose = () => {
    setAlertOpen(false);
    updateBranchManagerUserData('deleteBranchManagerUserData', {
      branchManagerUserName: '',
      branchManagerUserId: '',
    });
  };

  // Delete branchManager user function
  const deleteClick = async () => {
    const resCode = await deleteBranchManagerUser(branchManagerUserId);

    if (resCode === 200) {
      const getResCode = await getBranchManagerUserData(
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
        false,
      );
      if (getResCode === 200) {
        onClose();
      }
    }
  };

  // SEARCH BRANCH MANAGER USER FUNCTION
  const setOnSearchFnc = async (value) => {
    updateBranchManagerUserData('search', value);
    if (value?.length === 0) {
      // Cancel the debounced search when clearing the input
      cancelDebouncedSearch();
      await getBranchManagerUserData(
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
        false,
      );
    } else {
      debouncedSearch(value);
    }
  };

  // Debounced search function using ahooks
  const { run: debouncedSearch, cancel: cancelDebouncedSearch } = useDebounceFn(
    async (value) => {
      await getBranchManagerUserData(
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
        false,
      );
    },
    { wait: 1000 },
  );

  const handleSearchClear = async () => {
    await getBranchManagerUserData(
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
      false,
    );
  };

  const handleDrawerOpen = async () => {
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      // GET COMPANY MASTER DATA
      await getCompanyMasterData();

      // SET DATA FROM filterCompanyId TO dummyFilterCompanyId
      updateBranchManagerUserData('dummyFilterCompanyId', filterCompanyId);

      // CALL getLocationMasterData IF filterCompanyId EXISTING
      filterCompanyId
        ? await getLocationMasterData(filterCompanyId)
        : // ELSE INITIALSE THE locationMasterData DATA
          updateMasterState('locationMasterData', []);

      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updateBranchManagerUserData('dummyFilterLocationId', filterLocationId);

      // CALL getBranchMasterData IF filterCompanyId & filterLocationId EXISTING
      filterCompanyId && filterLocationId
        ? await getBranchMasterData(filterCompanyId, filterLocationId)
        : // ELSE INITIALSE THE branchMasterData DATA
          updateMasterState('branchMasterData', []);

      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateBranchManagerUserData('dummyFilterBranchId', filterBranchId);
    } else if (checkRolePermission('admin', authTokenData?.roles)) {
      // CALL getLocationMasterData
      await getLocationMasterData(authTokenData?.companyId);
      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updateBranchManagerUserData('dummyFilterLocationId', filterLocationId);
      // CALL getBranchMasterData IF filterLocationId EXISTING
      authTokenData?.companyId && filterLocationId
        ? await getBranchMasterData(authTokenData?.companyId, filterLocationId)
        : // ELSE INITIALSE THEbranchMasterData DATA
          updateMasterState('branchMasterData', []);
      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateBranchManagerUserData('dummyFilterBranchId', filterBranchId);
    } else if (checkRolePermission('locationManager', authTokenData?.roles)) {
      // CALL getBranchMasterData
      await getBranchMasterData(
        authTokenData?.companyId,
        authTokenData?.locationId,
      );
      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateBranchManagerUserData('dummyFilterBranchId', filterBranchId);
    }
    setFilterShow(true);
  };

  const clearFilterDataFns = async (type) => {
    setFilterShow(false);
    if (type === 'reset') {
      await getBranchManagerUserData(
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
        false,
      );
    } else {
      clearBranchManagerUserDummyFilterData();
    }
  };

  const onApplyFilter = async () => {
    setFilterShow(false);
    await getBranchManagerUserData(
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
      false,
    );
  };

  const handleClickFunction = async (type, value) => {
    if (type === 'dummyFilterCompanyId' && value) {
      dummyFilterLocationId &&
        updateBranchManagerUserData('dummyFilterLocationId', '');
      dummyFilterBranchId &&
        updateBranchManagerUserData('dummyFilterBranchId', '');
      locationMasterData && updateMasterState('locationMasterData', []);
      branchMasterData && updateMasterState('branchMasterData', []);
      await getLocationMasterData(value);
    } else if (type === 'dummyFilterLocationId' && value) {
      dummyFilterBranchId &&
        updateBranchManagerUserData('dummyFilterBranchId', '');
      branchMasterData && updateMasterState('branchMasterData', []);
      await getBranchMasterData(dummyFilterCompanyId, value);
    }
    updateBranchManagerUserData(type, value);
  };

  const onShowMoreClick = async () => {
    await getBranchManagerUserData(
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
      true,
    );
  };

  return (
    <Box
      sx={{
        ...branchManagerUserCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}
      {(Array.isArray(branchManagerUserData) &&
        branchManagerUserData.length > 0) ||
      search?.length > 0 ||
      (checkRolePermission('superAdmin', authTokenData?.roles) &&
        (filterCompanyId || filterLocationId || filterBranchId)) ||
      (checkRolePermission('admin', authTokenData?.roles) &&
        (filterLocationId || filterBranchId)) ||
      (checkRolePermission('locationManager', authTokenData?.roles) &&
        filterBranchId) ? (
        <Box py={1.5}>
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
              <Input
                id="search"
                placeholder={'Search by user name or mobile'}
                textFieldStyle={branchManagerUserCardList_style.searchFiledSx}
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
                  sx={branchManagerUserCardList_style.filterBoxSx}
                  display="flex"
                  justifyContent="center"
                  onClick={() => handleDrawerOpen()}
                >
                  {(checkRolePermission('superAdmin', authTokenData?.roles) &&
                    (filterCompanyId?.length > 0 ||
                      filterLocationId?.length > 0 ||
                      filterBranchId?.length > 0)) ||
                  (checkRolePermission('admin', authTokenData?.roles) &&
                    (filterLocationId?.length > 0 ||
                      filterBranchId?.length > 0)) ||
                  (checkRolePermission(
                    'locationManager',
                    authTokenData?.roles,
                  ) &&
                    filterBranchId?.length > 0) ? (
                    <Badge color="primary" badgeContent=" " variant="dot">
                      <FilterIcon id="filterApplied" />
                    </Badge>
                  ) : (
                    <FilterIcon id="filter" />
                  )}
                </Box>
              </Grid>
            )}
          </Grid>
        </Box>
      ) : null}

      {/* Skeleton Loader */}
      <Box sx={branchManagerUserCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(branchManagerUserData) &&
        branchManagerUserData?.length > 0 && (
          <Box>
            {totalBranchManagerUserDataCount && (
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
                {totalBranchManagerUserDataCount > 1
                  ? `${totalBranchManagerUserDataCount} users`
                  : `${totalBranchManagerUserDataCount} user`}
              </Typography>
            )}
            {branchManagerUserData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <ListCard
                  name={data?.name ?? ''}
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
                            ? `${data?.countryCode + ' ' + data?.mobileNumber}`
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
                            ? 'mobile'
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
                          ? `${data?.countryCode + ' ' + data?.mobileNumber}`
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
                          ? 'mobile'
                          : ''
                  }
                  thirdDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.branchName
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? `${data?.countryCode + ' ' + data?.mobileNumber}`
                        : ''
                  }
                  thirdDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'branch'
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? 'mobile'
                        : ''
                  }
                  fourthDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? `${data?.countryCode + ' ' + data?.mobileNumber}`
                      : ''
                  }
                  fourthDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'mobile'
                      : ''
                  }
                  createdDate={
                    data?.createdAt
                      ? getDateFormatToString(data?.createdAt, 'lll')
                      : ''
                  }
                  imageURL={data?.profilePicture ?? ''}
                  viewImage={false}
                  status={data?.statusName}
                  objectData={data}
                  setEditData={setEditData}
                  setStatusChangeData={setStatusChangeData}
                  setDeleteData={setDeleteData}
                  options={
                    checkRolePermission(
                      'superAdmin_admin_locationManager',
                      authTokenData?.roles,
                    )
                      ? data?.statusId === 1 || data?.statusId === 2
                        ? ['Edit', 'Status_update', 'Delete']
                        : ['Edit', 'Delete']
                      : []
                  }
                />
              </Box>
            ))}

            {totalBranchManagerUserDataCount > 0 &&
            totalBranchManagerUserDataCount > branchManagerUserData?.length ? (
              <LoadMoreComponent
                label="Show more users..."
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
      Array.isArray(branchManagerUserData) &&
      branchManagerUserData?.length === 0 ? (
        search?.length > 0 ||
        (checkRolePermission('superAdmin', authTokenData?.roles) &&
          (filterCompanyId || filterLocationId || filterBranchId)) ||
        (checkRolePermission('admin', authTokenData?.roles) &&
          (filterLocationId || filterBranchId)) ||
        (checkRolePermission('locationManager', authTokenData?.roles) &&
          filterBranchId) ? (
          <EmptyState
            IconRequired={<BranchManagerWithSearchEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead={
              checkRolePermission(
                'superAdmin_admin_locationManager',
                authTokenData?.roles,
              )
                ? 'No branch manager users were found with the current search or filter.'
                : 'No branch manager users were found with the current search.'
            }
          />
        ) : (
          <EmptyState
            IconRequired={<BranchManagerEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No branch manager users were found"
          />
        )
      ) : (
        <></>
      )}

      <DeleteNotificationPopup
        open={alertOpen}
        subTitleStyle={{
          fontWeight: 500,
        }}
        loading={deleteLoading}
        subTitle={`Are you sure, You want delete ${branchManagerUserName}?`}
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
      />
    </Box>
  );
}

export { BranchManagerUserCardList };
