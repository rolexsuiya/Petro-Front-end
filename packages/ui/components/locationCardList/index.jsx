import { Badge, Box, Grid, Typography } from '@mui/material';
import { useLocation } from '@petroleum/store/location';
import { useMaster } from '@petroleum/store/master';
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
  LocationEmptyState,
  LocationWithSearchEmptyState,
  SearchIcon,
} from '../../atoms';
import { EmptyState } from '../emptyState';
import { FilterDrawer } from '../filterDrawer';
import { ListCard } from '../listCard';
import { LoadMoreComponent } from '../loadMoreComponent';
import { SkeletonCard } from '../skeletonCard';
import { locationCardList_style } from './style';

function LocationCardList(props) {
  const { className = '', rootStyle = {}, editClick, ...rest } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const [filterShow, setFilterShow] = useState(false);

  const {
    locationState,
    loading,
    setEditLocationData,
    updateLocationData,
    getLocationData,
    locationStatusChange,
  } = useLocation();

  const {
    locationData,
    totalLocationDataCount,
    offset,
    limit,
    search,
    filterCompanyId,
    dummyFilterCompanyId,
  } = locationState;

  const { getCompanyMasterData, masterState } = useMaster();
  const { companyMasterData } = masterState;

  const filters = [
    {
      name: 'Choose Company',
      noDataFoundMessage: 'No companies were found.',
      keyName: 'dummyFilterCompanyId',
      data: companyMasterData,
      filterData: dummyFilterCompanyId,
    },
  ];

  const setEditData = async (value) => {
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      // GET COMPANY MASTER DATA
      await getCompanyMasterData();
    }
    await setEditLocationData(value);
    editClick();
  };

  // Status change function
  const setStatusChangeData = async (data) => {
    const resCode = await locationStatusChange(data?.id, !data?.isActive);
    if (resCode === 200) {
      const copyLocationData = JSON.parse(JSON.stringify(locationData));
      let index = locationData.findIndex((val) => val?.id === data?.id);
      if (index > -1) {
        copyLocationData[index].isActive = !data?.isActive;
        updateLocationData('locationData', copyLocationData);
      }
    }
  };

  // SEARCH COMPANY FUNCTION
  const setOnSearchFnc = async (value) => {
    updateLocationData('search', value);
    if (value?.length === 0) {
      // Cancel the debounced search when clearing the input
      cancelDebouncedSearch();

      await getLocationData(
        0,
        10,
        value ?? '',
        checkRolePermission('superAdmin', authTokenData?.roles)
          ? filterCompanyId
            ? filterCompanyId
            : ''
          : (authTokenData?.companyId ?? ''),
        false,
      );
    } else {
      debouncedSearch(value);
    }
  };

  // Debounced search function using ahooks
  const { run: debouncedSearch, cancel: cancelDebouncedSearch } = useDebounceFn(
    async (value) => {
      await getLocationData(
        0,
        10,
        value ?? '',
        checkRolePermission('superAdmin', authTokenData?.roles)
          ? filterCompanyId
            ? filterCompanyId
            : ''
          : (authTokenData?.companyId ?? ''),
        false,
      );
    },
    { wait: 1000 },
  );

  const handleSearchClear = async () => {
    await getLocationData(
      0,
      10,
      '',
      checkRolePermission('superAdmin', authTokenData?.roles)
        ? filterCompanyId
          ? filterCompanyId
          : ''
        : (authTokenData?.companyId ?? ''),
      false,
    );
  };

  const handleDrawerOpen = async () => {
    await getCompanyMasterData();
    updateLocationData('dummyFilterCompanyId', filterCompanyId);
    setFilterShow(true);
  };

  const clearFilterDataFns = async (type) => {
    setFilterShow(false);
    if (type === 'reset') {
      await getLocationData(
        0,
        10,
        search ?? '',
        checkRolePermission('superAdmin', authTokenData?.roles)
          ? ''
          : (authTokenData?.companyId ?? ''),
        false,
      );
    } else {
      updateLocationData('dummyFilterCompanyId', '');
    }
  };

  const handleClickFunction = (type, value) => {
    updateLocationData(type, value);
  };

  const onApplyFilter = async () => {
    setFilterShow(false);
    getLocationData(
      0,
      10,
      search ?? '',
      checkRolePermission('superAdmin', authTokenData?.roles)
        ? dummyFilterCompanyId
          ? dummyFilterCompanyId
          : ''
        : (authTokenData?.companyId ?? ''),
      false,
    );
  };

  const onShowMoreClick = async () => {
    await getLocationData(
      offset + 1,
      limit ?? 10,
      search ?? '',
      checkRolePermission('superAdmin', authTokenData?.roles)
        ? filterCompanyId
          ? filterCompanyId
          : ''
        : (authTokenData?.companyId ?? ''),
      true,
    );
  };

  return (
    <Box
      sx={{
        ...locationCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}
      {(Array.isArray(locationData) && locationData.length > 0) ||
      search?.length > 0 ||
      filterCompanyId ? (
        <Box py={1.5}>
          <Grid container columnSpacing={2} alignItems="center">
            <Grid
              item
              xs={
                checkRolePermission('superAdmin', authTokenData?.roles)
                  ? 10
                  : 12
              }
            >
              <Input
                id="search"
                placeholder={'Search by location name'}
                textFieldStyle={locationCardList_style.searchFiledSx}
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

            {checkRolePermission('superAdmin', authTokenData?.roles) && (
              <Grid item xs={2}>
                <Box
                  sx={locationCardList_style.filterBoxSx}
                  display="flex"
                  justifyContent="center"
                  onClick={() => handleDrawerOpen()}
                >
                  {filterCompanyId?.length === 0 ? (
                    <FilterIcon id="filter" />
                  ) : (
                    <Badge color="primary" badgeContent=" " variant="dot">
                      <FilterIcon id="filterApplied" />
                    </Badge>
                  )}
                </Box>
              </Grid>
            )}
          </Grid>
        </Box>
      ) : null}

      {/* Skeleton Loader */}
      <Box sx={locationCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(locationData) &&
        locationData?.length > 0 && (
          <Box>
            {totalLocationDataCount && (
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
                {totalLocationDataCount > 1
                  ? `${totalLocationDataCount} locations`
                  : `${totalLocationDataCount} location`}
              </Typography>
            )}
            {locationData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <ListCard
                  name={data?.locationName ?? ''}
                  imageURL={data?.locationImage ?? ''}
                  viewImage={false}
                  description={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.companyName
                      : data?.locationAddress
                  }
                  descriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'company'
                      : 'address'
                  }
                  secondDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.locationAddress
                      : ''
                  }
                  secondDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'address'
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
                      'superAdmin_admin',
                      authTokenData?.roles,
                    )
                      ? ['Edit', 'Status_update']
                      : []
                  }
                />
              </Box>
            ))}

            {totalLocationDataCount > 0 &&
            totalLocationDataCount > locationData?.length ? (
              <LoadMoreComponent
                label="Show more locations..."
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
      Array.isArray(locationData) &&
      locationData?.length === 0 ? (
        search?.length > 0 || filterCompanyId ? (
          <EmptyState
            IconRequired={<LocationWithSearchEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead={
              checkRolePermission('superAdmin', authTokenData?.roles)
                ? 'No locations were found with the current search or filter.'
                : 'No locations were found with the current search.'
            }
          />
        ) : (
          <EmptyState
            IconRequired={<LocationEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No locations were found."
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

LocationCardList.propTypes = {
  className: PropTypes.string,
  rootStyle: PropTypes.object,
};

export { LocationCardList };
