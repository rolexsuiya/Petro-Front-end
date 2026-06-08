import { Badge, Box, Grid, Typography } from '@mui/material';
import { useMaster } from '@petroleum/store/master';
import { usePump } from '@petroleum/store/pump';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useDebounceFn } from 'ahooks';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { getDateFormatToString } from '../../../dayjs';
import {
  CloseIcon,
  FilterIcon,
  Input,
  PumpEmptyState,
  PumpWithSearchEmptyState,
  SearchIcon,
} from '../../atoms';
import { EmptyState } from '../emptyState';
import { FilterDrawer } from '../filterDrawer';
import { ListCard } from '../listCard';
import { LoadMoreComponent } from '../loadMoreComponent';
import { SkeletonCard } from '../skeletonCard';
import { pumpCardList_style } from './style';

function PumpCardList(props) {
  const { className = '', rootStyle = {}, editClick, ...rest } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const [filterShow, setFilterShow] = useState(false);

  const {
    pumpState,
    loading,
    setEditPumpData,
    updatePumpData,
    getPumpData,
    pumpStatusChange,
    updatePumpDummyFilterData,
  } = usePump();

  const {
    pumpData,
    totalPumpDataCount,
    offset,
    limit,
    search,
    filterCompanyId,
    dummyFilterCompanyId,
    filterLocationId,
    dummyFilterLocationId,
    filterBranchId,
    dummyFilterBranchId,
  } = pumpState;

  const {
    getCompanyMasterData,
    getLocationMasterData,
    getBranchMasterData,
    updateMasterState,
    masterState,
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
    await setEditPumpData(value, authTokenData);
    editClick();
  };

  // Status change function
  const setStatusChangeData = async (data) => {
    const resCode = await pumpStatusChange(data?.id, !data?.isActive);
    if (resCode === 200) {
      const copyPumpData = JSON.parse(JSON.stringify(pumpData));
      let index = pumpData.findIndex((val) => val?.id === data?.id);
      if (index > -1) {
        copyPumpData[index].isActive = !data?.isActive;
        updatePumpData('pumpData', copyPumpData);
      }
    }
  };

  const handleSearchClear = async () => {
    await getPumpData(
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

  // SEARCH BRANCH MANAGER USER FUNCTION
  const setOnSearchFnc = async (value) => {
    updatePumpData('search', value);
    if (value?.length === 0) {
      // Cancel the debounced search when clearing the input
      cancelDebouncedSearch();
      await getPumpData(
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
      await getPumpData(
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

  const handleDrawerOpen = async () => {
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      // GET COMPANY MASTER DATA
      await getCompanyMasterData();

      // SET DATA FROM filterCompanyId TO dummyFilterCompanyId
      updatePumpData('dummyFilterCompanyId', filterCompanyId);

      // CALL getLocationMasterData IF filterCompanyId EXISTING
      filterCompanyId
        ? await getLocationMasterData(filterCompanyId)
        : // ELSE INITIALSE THE locationMasterData DATA
          updateMasterState('locationMasterData', []);

      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updatePumpData('dummyFilterLocationId', filterLocationId);

      // CALL getBranchMasterData IF filterCompanyId & filterLocationId EXISTING
      filterCompanyId && filterLocationId
        ? await getBranchMasterData(filterCompanyId, filterLocationId)
        : // ELSE INITIALSE THE branchMasterData DATA
          updateMasterState('branchMasterData', []);

      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updatePumpData('dummyFilterBranchId', filterBranchId);
    } else if (checkRolePermission('admin', authTokenData?.roles)) {
      // CALL getLocationMasterData
      await getLocationMasterData(authTokenData?.companyId);
      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updatePumpData('dummyFilterLocationId', filterLocationId);
      // CALL getBranchMasterData IF filterLocationId EXISTING
      authTokenData?.companyId && filterLocationId
        ? await getBranchMasterData(authTokenData?.companyId, filterLocationId)
        : // ELSE INITIALSE THEbranchMasterData DATA
          updateMasterState('branchMasterData', []);
      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updatePumpData('dummyFilterBranchId', filterBranchId);
    } else if (checkRolePermission('locationManager', authTokenData?.roles)) {
      // CALL getBranchMasterData
      await getBranchMasterData(
        authTokenData?.companyId,
        authTokenData?.locationId,
      );
      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updatePumpData('dummyFilterBranchId', filterBranchId);
    }
    setFilterShow(true);
  };

  const clearFilterDataFns = async (type) => {
    setFilterShow(false);
    if (type === 'reset') {
      await getPumpData(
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
      updatePumpDummyFilterData();
    }
  };

  const onApplyFilter = async () => {
    setFilterShow(false);
    await getPumpData(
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
      dummyFilterLocationId && updatePumpData('dummyFilterLocationId', '');
      dummyFilterBranchId && updatePumpData('dummyFilterBranchId', '');
      locationMasterData && updateMasterState('locationMasterData', []);
      branchMasterData && updateMasterState('branchMasterData', []);
      await getLocationMasterData(value);
    } else if (type === 'dummyFilterLocationId' && value) {
      dummyFilterBranchId && updatePumpData('dummyFilterBranchId', '');
      branchMasterData && updateMasterState('branchMasterData', []);
      await getBranchMasterData(dummyFilterCompanyId, value);
    }
    updatePumpData(type, value);
  };

  const onShowMoreClick = async () => {
    await getPumpData(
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
        ...pumpCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}
      {(Array.isArray(pumpData) && pumpData.length > 0) ||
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
                placeholder={'Search by pump number'}
                textFieldStyle={pumpCardList_style.searchFiledSx}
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
                type={'number'}
              />
            </Grid>

            {checkRolePermission(
              'superAdmin_admin_locationManager',
              authTokenData?.roles,
            ) ? (
              <Grid item xs={2}>
                <Box
                  sx={pumpCardList_style.filterBoxSx}
                  display="flex"
                  justifyContent="center"
                  onClick={() => handleDrawerOpen()}
                >
                  {(checkRolePermission('superAdmin', authTokenData?.roles) &&
                    (filterCompanyId?.length > 0 ||
                      filterLocationId?.length > 0 ||
                      filterBranchId?.length > 0)) ||
                  (checkRolePermission('admin', authTokenData?.roles) &&
                    (filterLocationId?.length === 0 ||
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
            ) : null}
          </Grid>
        </Box>
      ) : null}

      {/* Skeleton Loader */}
      <Box sx={pumpCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(pumpData) &&
        pumpData?.length > 0 && (
          <Box>
            {totalPumpDataCount && (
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
                {totalPumpDataCount > 1
                  ? `${totalPumpDataCount} pumps`
                  : `${totalPumpDataCount} pump`}
              </Typography>
            )}
            {pumpData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <ListCard
                  showImage={false}
                  name={`Pump No: ${data?.pumpNumber}`}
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
                          : data?.pumpTypeName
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
                          : 'pumpType'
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
                          ? data?.pumpTypeName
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
                          ? 'pumpType'
                          : ''
                  }
                  thirdDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.branchName
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? data?.pumpTypeName
                        : ''
                  }
                  thirdDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'branch'
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? 'pumpType'
                        : ''
                  }
                  fourthDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.pumpTypeName
                      : ''
                  }
                  fourthDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'pumpType'
                      : ''
                  }
                  createdDate={
                    data?.createdAt
                      ? getDateFormatToString(data?.createdAt, 'lll')
                      : ''
                  }
                  status={data?.isActive ? 'Active' : 'In-Active'}
                  objectData={data}
                  setEditData={setEditData}
                  setStatusChangeData={setStatusChangeData}
                  options={
                    checkRolePermission(
                      'superAdmin_admin_locationManager_branchManager',
                      authTokenData?.roles,
                    )
                      ? ['Edit', 'Status_update']
                      : []
                  }
                />
              </Box>
            ))}

            {totalPumpDataCount > 0 && totalPumpDataCount > pumpData?.length ? (
              <LoadMoreComponent
                label="Show more pumps..."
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
      Array.isArray(pumpData) &&
      pumpData?.length === 0 ? (
        search?.length > 0 ||
        (checkRolePermission('superAdmin', authTokenData?.roles) &&
          (filterCompanyId || filterLocationId || filterBranchId)) ||
        (checkRolePermission('admin', authTokenData?.roles) &&
          (filterLocationId || filterBranchId)) ||
        (checkRolePermission('locationManager', authTokenData?.roles) &&
          filterBranchId) ? (
          <EmptyState
            IconRequired={<PumpWithSearchEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead={
              checkRolePermission(
                'superAdmin_admin_locationManager',
                authTokenData?.roles,
              )
                ? 'No pumps were found with the current search or filter.'
                : 'No pumps were found with the current search.'
            }
          />
        ) : (
          <EmptyState
            IconRequired={<PumpEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No pumps were found."
          />
        )
      ) : (
        <></>
      )}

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

PumpCardList.propTypes = {
  className: PropTypes.string,
  rootStyle: PropTypes.object,
};
export { PumpCardList };
