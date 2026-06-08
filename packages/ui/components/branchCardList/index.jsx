import { Badge, Box, Grid, Typography } from '@mui/material';
import { useBranch } from '@petroleum/store/branch';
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
  BranchEmptyState,
  CloseIcon,
  FilterIcon,
  Input,
  SearchIcon,
} from '../../atoms';
import { EmptyState } from '../emptyState';
import { FilterDrawer } from '../filterDrawer';
import { ListCard } from '../listCard';
import { LoadMoreComponent } from '../loadMoreComponent';
import { SkeletonCard } from '../skeletonCard';
import { branchCardList_style } from './style';

function BranchCardList(props) {
  const { className = '', rootStyle = {}, editClick, ...rest } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const [filterShow, setFilterShow] = useState(false);

  const {
    branchState,
    loading,
    setEditBranchData,
    updateBranchData,
    getBranchData,
    branchStatusChange,
    clearBranchDummyFilterData,
  } = useBranch();

  const {
    branchData,
    totalBranchDataCount,
    offset,
    limit,
    search,
    filterCompanyId,
    dummyFilterCompanyId,
    filterLocationId,
    dummyFilterLocationId,
  } = branchState;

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
    await setEditBranchData(value);
    editClick();
  };

  // Status change function
  const setStatusChangeData = async (data) => {
    const resCode = await branchStatusChange(data?.id, !data?.isActive);
    if (resCode === 200) {
      const copyBranchData = JSON.parse(JSON.stringify(branchData));
      let index = branchData.findIndex((val) => val?.id === data?.id);
      if (index > -1) {
        copyBranchData[index].isActive = !data?.isActive;
        updateBranchData('branchData', copyBranchData);
      }
    }
  };

  // SEARCH COMPANY FUNCTION
  const setOnSearchFnc = async (value) => {
    updateBranchData('search', value);
    if (value?.length === 0) {
      // Cancel the debounced search when clearing the input
      cancelDebouncedSearch();

      await getBranchData(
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
        false,
      );
    } else {
      debouncedSearch(value);
    }
  };

  // Debounced search function using ahooks
  const { run: debouncedSearch, cancel: cancelDebouncedSearch } = useDebounceFn(
    async (value) => {
      await getBranchData(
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
        false,
      );
    },
    { wait: 1000 },
  );

  const handleSearchClear = async () => {
    await getBranchData(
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
      updateBranchData('dummyFilterCompanyId', filterCompanyId);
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
      updateBranchData('dummyFilterLocationId', filterLocationId);
    }
    setFilterShow(true);
  };

  const onApplyFilter = async () => {
    setFilterShow(false);
    await getBranchData(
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

  const clearFilterDataFns = async (type) => {
    setFilterShow(false);
    if (type === 'reset') {
      await getBranchData(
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
      clearBranchDummyFilterData();
    }
  };

  const handleClickFunction = async (type, value) => {
    if (
      checkRolePermission('superAdmin', authTokenData?.roles) &&
      type === 'dummyFilterCompanyId' &&
      value
    ) {
      await getLocationMasterData(value);
    }
    updateBranchData(type, value);
  };

  const onShowMoreClick = async () => {
    await getBranchData(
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
        ...branchCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}
      {(Array.isArray(branchData) && branchData.length > 0) ||
      search?.length > 0 ||
      (checkRolePermission('superAdmin', authTokenData?.roles) &&
        (filterCompanyId || filterLocationId)) ||
      (checkRolePermission('admin', authTokenData?.roles) &&
        filterLocationId) ? (
        <Box py={1.5}>
          <Grid container columnSpacing={2} alignItems="center">
            <Grid
              item
              xs={
                checkRolePermission('superAdmin_admin', authTokenData?.roles)
                  ? 10
                  : 12
              }
            >
              <Input
                id="search"
                placeholder={'Search by branch name'}
                textFieldStyle={branchCardList_style.searchFiledSx}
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

            {checkRolePermission('superAdmin_admin', authTokenData?.roles) ? (
              <Grid item xs={2}>
                <Box
                  sx={branchCardList_style.filterBoxSx}
                  display="flex"
                  justifyContent="center"
                  onClick={() => handleDrawerOpen()}
                >
                  {(checkRolePermission('superAdmin', authTokenData?.roles) &&
                    filterCompanyId?.length > 0) ||
                  filterLocationId?.length > 0 ||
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
            ) : null}
          </Grid>
        </Box>
      ) : null}

      {/* Skeleton Loader */}
      <Box sx={branchCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(branchData) &&
        branchData.length > 0 && (
          <Box>
            {totalBranchDataCount && (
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
                {totalBranchDataCount > 1
                  ? `${totalBranchDataCount} branches`
                  : `${totalBranchDataCount} branch`}
              </Typography>
            )}
            {branchData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <ListCard
                  name={data?.branchName ?? ''}
                  imageURL={data?.branchImage ?? ''}
                  viewImage={false}
                  description={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.companyName
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? data?.locationName
                        : data?.branchAddress
                  }
                  descriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'company'
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? 'location'
                        : 'address'
                  }
                  secondDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.locationName
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? data?.branchAddress
                        : ''
                  }
                  secondDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'location'
                      : checkRolePermission('admin', authTokenData?.roles)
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
                      'superAdmin_admin_locationManager',
                      authTokenData?.roles,
                    )
                      ? ['Edit', 'Status_update']
                      : []
                  }
                />
              </Box>
            ))}

            {totalBranchDataCount > 0 &&
            totalBranchDataCount > branchData?.length ? (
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
      Array.isArray(branchData) &&
      branchData?.length === 0 ? (
        search?.length > 0 ||
        (checkRolePermission('superAdmin', authTokenData?.roles) &&
          (filterCompanyId || filterLocationId)) ||
        (checkRolePermission('admin', authTokenData?.roles) &&
          filterLocationId) ? (
          <EmptyState
            IconRequired={<BranchEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead={
              checkRolePermission('superAdmin_admin', authTokenData?.roles)
                ? 'No branches were found with the current search or filter.'
                : 'No branches were found with the current search.'
            }
          />
        ) : (
          <EmptyState
            IconRequired={<BranchEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No branches were found."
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

BranchCardList.propTypes = {
  className: PropTypes.string,
  rootStyle: PropTypes.object,
};

export { BranchCardList };
