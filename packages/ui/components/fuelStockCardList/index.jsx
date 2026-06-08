import { Badge, Box, Grid, Typography } from '@mui/material';
import { useFuelStock } from '@petroleum/store/fuelStock';
import { useMaster } from '@petroleum/store/master';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useDebounceFn } from 'ahooks';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CloseIcon,
  FilterIcon,
  FuelStockEmptyState,
  Input,
  SearchIcon,
} from '../../atoms';
import { EmptyState } from '../emptyState';
import { FilterDrawer } from '../filterDrawer';
import { FuelStockCard } from '../fuelStockCard';
import { LoadMoreComponent } from '../loadMoreComponent';
import { SkeletonCard } from '../skeletonCard';
import { fuelStockCardList_style } from './style';

function FuelStockCardList(props) {
  const { className = '', rootStyle = {}, ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const [filterShow, setFilterShow] = useState(false);

  const {
    fuelStockState,
    loading,
    updateFuelStockData,
    getFuelStockData,
    updateFuelStockDummyFilterData,
  } = useFuelStock();

  const {
    fuelStockData,
    totalFuelStockDataCount,
    offset,
    limit,
    search,
    filterCompanyId,
    dummyFilterCompanyId,
    filterLocationId,
    dummyFilterLocationId,
    filterBranchId,
    dummyFilterBranchId,
  } = fuelStockState;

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

  const handleSearchClear = async () => {
    await getFuelStockData(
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
    updateFuelStockData('search', value);
    if (value?.length === 0) {
      // Cancel the debounced search when clearing the input
      cancelDebouncedSearch();
      await getFuelStockData(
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
      await getFuelStockData(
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
      updateFuelStockData('dummyFilterCompanyId', filterCompanyId);

      // CALL getLocationMasterData IF filterCompanyId EXISTING
      filterCompanyId
        ? await getLocationMasterData(filterCompanyId)
        : // ELSE INITIALSE THE locationMasterData DATA
          updateMasterState('locationMasterData', []);

      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updateFuelStockData('dummyFilterLocationId', filterLocationId);

      // CALL getBranchMasterData IF filterCompanyId & filterLocationId EXISTING
      filterCompanyId && filterLocationId
        ? await getBranchMasterData(filterCompanyId, filterLocationId)
        : // ELSE INITIALSE THE branchMasterData DATA
          updateMasterState('branchMasterData', []);

      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateFuelStockData('dummyFilterBranchId', filterBranchId);
    } else if (checkRolePermission('admin', authTokenData?.roles)) {
      // CALL getLocationMasterData
      await getLocationMasterData(authTokenData?.companyId);
      // SET DATA FROM filterLocationId TO dummyFilterLocationId
      updateFuelStockData('dummyFilterLocationId', filterLocationId);
      // CALL getBranchMasterData IF filterLocationId EXISTING
      authTokenData?.companyId && filterLocationId
        ? await getBranchMasterData(authTokenData?.companyId, filterLocationId)
        : // ELSE INITIALSE THEbranchMasterData DATA
          updateMasterState('branchMasterData', []);
      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateFuelStockData('dummyFilterBranchId', filterBranchId);
    } else if (checkRolePermission('locationManager', authTokenData?.roles)) {
      // CALL getBranchMasterData
      await getBranchMasterData(
        authTokenData?.companyId,
        authTokenData?.locationId,
      );
      // SET DATA FROM filterBranchId TO dummyFilterBranchId
      updateFuelStockData('dummyFilterBranchId', filterBranchId);
    }
    setFilterShow(true);
  };

  const clearFilterDataFns = async (type) => {
    setFilterShow(false);
    if (type === 'reset') {
      await getFuelStockData(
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
      updateFuelStockDummyFilterData();
    }
  };

  const onApplyFilter = async () => {
    setFilterShow(false);
    await getFuelStockData(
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
      dummyFilterLocationId && updateFuelStockData('dummyFilterLocationId', '');
      dummyFilterBranchId && updateFuelStockData('dummyFilterBranchId', '');
      locationMasterData && updateMasterState('locationMasterData', []);
      branchMasterData && updateMasterState('branchMasterData', []);
      await getLocationMasterData(value);
    } else if (type === 'dummyFilterLocationId' && value) {
      dummyFilterBranchId && updateFuelStockData('dummyFilterBranchId', '');
      branchMasterData && updateMasterState('branchMasterData', []);
      await getBranchMasterData(dummyFilterCompanyId, value);
    }
    updateFuelStockData(type, value);
  };

  const onShowMoreClick = async () => {
    await getFuelStockData(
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

  const viewLogClick = (val) => {
    navigate(`/fuelStockHistory/${val?.id}`);
  };

  return (
    <Box
      sx={{
        ...fuelStockCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}
      {(Array.isArray(fuelStockData) && fuelStockData.length > 0) ||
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
                placeholder={'Search by branch name'}
                textFieldStyle={fuelStockCardList_style.searchFiledSx}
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
            ) ? (
              <Grid item xs={2}>
                <Box
                  sx={fuelStockCardList_style.filterBoxSx}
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
      <Box sx={fuelStockCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(fuelStockData) &&
        fuelStockData?.length > 0 && (
          <Box>
            {totalFuelStockDataCount && (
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
                {totalFuelStockDataCount > 1
                  ? `${totalFuelStockDataCount} branch stocks`
                  : `${totalFuelStockDataCount} branch stock`}
              </Typography>
            )}
            {fuelStockData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <FuelStockCard
                  companyName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.companyName
                      : ''
                  }
                  locationName={
                    checkRolePermission(
                      'superAdmin_admin',
                      authTokenData?.roles,
                    )
                      ? data?.locationName
                      : ''
                  }
                  branchName={
                    checkRolePermission(
                      'superAdmin_admin_locationManager_branchManager',
                      authTokenData?.roles,
                    )
                      ? data?.branchName
                      : ''
                  }
                  petrolStock={data?.availablePetrolQuantity ?? 0}
                  petrolStockData={`Petrol : ${data?.availablePetrolQuantity} ltr out of ${data?.petrolTankMaximumCapacity} ltr`}
                  speedPetrolStock={data?.availableSpeedPetrolQuantity ?? ''}
                  speedPetrolStockData={`Speed Petrol : ${data?.availableSpeedPetrolQuantity} ltr out of ${data?.speedPetrolTankMaximumCapacity} ltr`}
                  dieselStock={data?.availableDieselQuantity ?? ''}
                  dieselStockData={`Diesel : ${data?.availableDieselQuantity} ltr out of ${data?.dieselTankMaximumCapacity} ltr`}
                  lpgGasStock={data?.availableLpgGasQuantity ?? ''}
                  lpgGasStockData={`LPG Gas : ${data?.availableLpgGasQuantity} ltr out of ${data?.lpgGasTankMaximumCapacity} ltr`}
                  cngGasStock={data?.availableCngGasQuantity ?? ''}
                  cngGasStockData={`CNG Gas : ${data?.availableCngGasQuantity} ltr out of ${data?.cngGasTankMaximumCapacity} ltr`}
                  oilStock={data?.availableOilQuantity ?? ''}
                  oilStockData={`Oil : ${data?.availableOilQuantity} ltr out of ${data?.oilTankMaximumCapacity} ltr`}
                  objectData={data}
                  isStockAvailable={
                    data?.availablePetrolQuantity > 0 ||
                    data?.availableSpeedPetrolQuantity > 0 ||
                    data?.availableDieselQuantity > 0 ||
                    data?.availableLpgGasQuantity > 0 ||
                    data?.availableCngGasQuantity > 0 ||
                    data?.availableOilQuantity > 0
                      ? true
                      : false
                  }
                  options={
                    checkRolePermission(
                      'superAdmin_admin_locationManager_branchManager',
                      authTokenData?.roles,
                    )
                      ? ['View Log']
                      : []
                  }
                  viewLogClick={viewLogClick}
                />
              </Box>
            ))}

            {totalFuelStockDataCount > 0 &&
            totalFuelStockDataCount > fuelStockData?.length ? (
              <LoadMoreComponent
                label="Show more branch fuel stocks..."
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
        Array.isArray(fuelStockData) &&
        fuelStockData?.length === 0 && (
          <EmptyState
            IconRequired={<FuelStockEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No fuel stocks were found."
          />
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

FuelStockCardList.propTypes = {
  className: PropTypes.string,
  rootStyle: PropTypes.object,
};
export { FuelStockCardList };
