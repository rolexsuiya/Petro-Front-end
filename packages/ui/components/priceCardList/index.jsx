import { Badge, Box, Grid, Typography } from '@mui/material';
import { useMaster } from '@petroleum/store/master';
import { usePrice } from '@petroleum/store/price';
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
  BranchEmptyState,
  CloseIcon,
  FilterIcon,
  Input,
  SearchIcon,
} from '../../atoms';
import { PriceAuditEmptyStateIcon } from '../../atoms/icons/iconSet4';
import { EmptyState } from '../emptyState';
import { FilterDrawer } from '../filterDrawer';
import { LoadMoreComponent } from '../loadMoreComponent';
import { PriceCard } from '../priceCard';
import { SkeletonCard } from '../skeletonCard';
import { priceCardList_style } from './style';

function PriceCardList(props) {
  const { className = '', rootStyle = {}, editClick, ...rest } = props;

  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const [filterShow, setFilterShow] = useState(false);

  const {
    priceState,
    loading,
    setEditPriceData,
    updatePriceData,
    getPriceData,
    updatePriceDummyFilterData,
  } = usePrice();

  const {
    priceData,
    totalPriceDataCount,
    offset,
    limit,
    search,
    filterCompanyId,
    dummyFilterCompanyId,
    filterLocationId,
    dummyFilterLocationId,
  } = priceState;

  const {
    getCompanyMasterData,
    getLocationMasterData,
    updateMasterState,
    masterState,
  } = useMaster();
  const { companyMasterData, locationMasterData } = masterState;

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
        ]
      : [];

  const setEditData = async (value) => {
    await setEditPriceData(value);
    editClick();
  };

  const viewPriceLog = async (value) => {
    navigate(`/priceAudit/${value?.locationId}`);
  };

  // SEARCH PRICE FUNCTION
  const setOnSearchFnc = async (value) => {
    updatePriceData('search', value);
    if (value?.length === 0) {
      // Cancel the debounced search when clearing the input
      cancelDebouncedSearch();
      await getPriceData(
        0,
        10,
        value,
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
        false,
      );
    } else {
      debouncedSearch(value);
    }
  };

  // Debounced search function using ahooks
  const { run: debouncedSearch, cancel: cancelDebouncedSearch } = useDebounceFn(
    async (value) => {
      await getPriceData(
        0,
        10,
        value,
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
        false,
      );
    },
    { wait: 1000 },
  );

  const handleSearchClear = async () => {
    await getPriceData(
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
      false,
    );
  };

  const handleDrawerOpen = async () => {
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      // GET COMPANY MASTER DATA FOR SUPER ADMIN
      await getCompanyMasterData();
      updatePriceData('dummyFilterCompanyId', filterCompanyId);
    }
    if (checkRolePermission('superAdmin_admin', authTokenData?.roles)) {
      // GET LOCATION MASTER DATA FOR SUPER ADMIN
      if (checkRolePermission('superAdmin', authTokenData?.roles)) {
        if (filterCompanyId && filterCompanyId?.length > 0) {
          await getLocationMasterData(filterCompanyId);
        } else {
          updateMasterState('locationMasterData', []);
        }
      }
      // GET LOCATION MASTER DATA FOR ADMIN
      else {
        await getLocationMasterData(authTokenData?.companyId);
      }
      updatePriceData('dummyFilterLocationId', filterLocationId);
    }

    setFilterShow(true);
  };

  const clearFilterDataFns = async (type) => {
    setFilterShow(false);
    if (type === 'reset') {
      await getPriceData(
        0,
        10,
        search ?? '',
        checkRolePermission('superAdmin', authTokenData?.roles)
          ? ''
          : (authTokenData?.companyId ?? ''),
        checkRolePermission('superAdmin_admin', authTokenData?.roles)
          ? ''
          : (authTokenData?.locationId ?? ''),
        false,
      );
    } else {
      updatePriceDummyFilterData();
    }
  };

  const onApplyFilter = async () => {
    setFilterShow(false);
    await getPriceData(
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
      false,
    );
  };

  const handleClickFunction = async (type, value) => {
    if (
      type === 'dummyFilterCompanyId' &&
      checkRolePermission('superAdmin', authTokenData?.roles) &&
      value?.length > 0
    ) {
      await getLocationMasterData(value);
    }
    updatePriceData(type, value);
  };

  const onShowMoreClick = async () => {
    await getPriceData(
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
      true,
    );
  };

  return (
    <Box
      sx={{
        ...priceCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}
      {(Array.isArray(priceData) && priceData.length > 0) ||
      search?.length > 0 ||
      (checkRolePermission('superAdmin', authTokenData?.roles) &&
        (filterCompanyId || filterLocationId)) ||
      (checkRolePermission('admin', authTokenData?.roles) &&
        filterLocationId) ? (
        <Box py={1.5}>
          <Grid container columnSpacing={2} alignItems="center">
            {checkRolePermission('superAdmin_admin', authTokenData?.roles) && (
              <>
                <Grid item xs={10}>
                  <Input
                    id="search"
                    placeholder={'Search by location name'}
                    textFieldStyle={priceCardList_style.searchFiledSx}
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
                <Grid item xs={2}>
                  <Box
                    sx={priceCardList_style.filterBoxSx}
                    display="flex"
                    justifyContent="center"
                    onClick={() => handleDrawerOpen()}
                  >
                    {(checkRolePermission('superAdmin', authTokenData?.roles) &&
                      (filterCompanyId?.length > 0) |
                        (filterLocationId?.length > 0)) ||
                    (checkRolePermission('admin', authTokenData?.roles) &&
                      filterLocationId?.length > 0) ? (
                      <Badge color="primary" badgeContent=" " variant="dot">
                        <FilterIcon id="filterApplied" />
                      </Badge>
                    ) : (
                      <FilterIcon id="filter" />
                    )}
                  </Box>
                </Grid>
              </>
            )}
          </Grid>
        </Box>
      ) : null}

      {/* Skeleton Loader */}
      <Box sx={priceCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(priceData) &&
        priceData?.length > 0 && (
          <Box>
            {totalPriceDataCount > 1 && (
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
                {`${totalPriceDataCount} prices`}
              </Typography>
            )}

            {priceData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <PriceCard
                  index={i}
                  value={data}
                  isUpdateAccess={
                    checkRolePermission(
                      'superAdmin_admin_locationManager',
                      authTokenData?.roles,
                    )
                      ? true
                      : false
                  }
                  companyName={data?.companyName}
                  showCompanyName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? true
                      : false
                  }
                  showLocationName={
                    checkRolePermission(
                      'superAdmin_admin',
                      authTokenData?.roles,
                    )
                      ? true
                      : false
                  }
                  locationName={data?.locationName}
                  petrolPrice={data?.petrolPrice}
                  speedPetrolPrice={data?.speedPetrolPrice}
                  dieselPrice={data?.dieselPrice}
                  lpgGasPrice={data?.lpgGasPrice}
                  cngGasPrice={data?.cngGasPrice}
                  oilPrice={data?.oilPrice}
                  rootStyle={{
                    my: 1.5,
                    border: '2px solid',
                    borderColor: 'primary.lighter',
                    '&:hover': {
                      borderColor: 'primary.light',
                    },
                  }}
                  setEditData={setEditData}
                  viewPriceLog={viewPriceLog}
                />
              </Box>
            ))}

            {totalPriceDataCount > 0 &&
            totalPriceDataCount > priceData?.length ? (
              <LoadMoreComponent
                label="Show more prices..."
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
      Array.isArray(priceData) &&
      priceData?.length === 0 ? (
        search?.length > 0 ||
        (checkRolePermission('superAdmin', authTokenData?.roles) &&
          (filterCompanyId || filterLocationId)) ||
        (checkRolePermission('admin', authTokenData?.roles) &&
          filterLocationId) ? (
          <EmptyState
            IconRequired={<PriceAuditEmptyStateIcon />}
            emptyStateStyle={{ mt: 2 }}
            mainHead={
              checkRolePermission('superAdmin_admin', authTokenData?.roles)
                ? 'No prices were found with the current filter.'
                : 'No prices were found with the current search.'
            }
          />
        ) : (
          <EmptyState
            IconRequired={<PriceAuditEmptyStateIcon />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No prices were found."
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

PriceCardList.propTypes = {
  className: PropTypes.string,
  rootStyle: PropTypes.object,
};
export { PriceCardList };
