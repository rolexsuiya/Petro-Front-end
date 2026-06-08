import { Badge, Box, Grid, Typography } from '@mui/material';
import { useLocationManagerUser } from '@petroleum/store/locationManagerUser';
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
  LocationManagerEmptyState,
  LocationManagerWithSearchEmptyState,
  SearchIcon,
} from '../../atoms';
import { DeleteNotificationPopup } from '../deleteNotificationPopup';
import { EmptyState } from '../emptyState';
import { FilterDrawer } from '../filterDrawer';
import { ListCard } from '../listCard';
import { LoadMoreComponent } from '../loadMoreComponent';
import { SkeletonCard } from '../skeletonCard';
import { locationManagerUserCardList_style } from './style';

function LocationManagerUserCardList(props) {
  const { className = '', rootStyle = {}, editClick, ...rest } = props;

  const [alertOpen, setAlertOpen] = useState();
  const [filterShow, setFilterShow] = useState(false);

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const {
    locationManagerUserState,
    loading,
    deleteLoading,
    updateLocationManagerUserData,
    getLocationManagerUserData,
    deleteLocationManagerUser,
    locationManagerUserStatusChange,
  } = useLocationManagerUser();

  const {
    locationManagerUserData,
    totalLocationManagerUserDataCount,
    offset,
    limit,
    search,
    deleteLocationManagerUserData,
    dummyFilterCompanyId,
    filterCompanyId,
    dummyFilterLocationId,
    filterLocationId,
  } = locationManagerUserState;
  const { locationManagerUserName, locationManagerUserId } =
    deleteLocationManagerUserData;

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
    editClick(value?.id);
  };

  // Status change function
  const setStatusChangeData = async (data) => {
    const resCode = await locationManagerUserStatusChange(
      data?.id,
      data?.statusId === 1 ? 2 : 1,
    );
    if (resCode === 200) {
      const copyLocationManagerUserData = JSON.parse(
        JSON.stringify(locationManagerUserData),
      );
      let index = locationManagerUserData.findIndex(
        (val) => val?.id === data?.id,
      );
      if (index > -1) {
        copyLocationManagerUserData[index].statusId =
          data?.statusId === 1 ? 2 : 1;
        copyLocationManagerUserData[index].statusName =
          data?.statusId === 1 ? 'In Active' : 'Active';
        updateLocationManagerUserData(
          'locationManagerUserData',
          copyLocationManagerUserData,
        );
      }
    }
  };

  const setDeleteData = async (value) => {
    await updateLocationManagerUserData('deleteLocationManagerUserData', {
      locationManagerUserName: value?.name ?? '',
      locationManagerUserId: value?.id ?? '',
    });
    setAlertOpen(true);
  };

  // Delete modal close function
  const onClose = () => {
    setAlertOpen(false);
    updateLocationManagerUserData('deleteLocationManagerUserData', {
      locationManagerUserName: '',
      locationManagerUserId: '',
    });
  };

  // Delete locationManager user function
  const deleteClick = async () => {
    const resCode = await deleteLocationManagerUser(locationManagerUserId);

    if (resCode === 200) {
      onClose();
      getLocationManagerUserData(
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
        false,
      );
    }
  };

  // SEARCH ADMIN USER FUNCTION
  const setOnSearchFnc = async (value) => {
    updateLocationManagerUserData('search', value);
    if (value?.length === 0) {
      // Cancel the debounced search when clearing the input
      cancelDebouncedSearch();
      await getLocationManagerUserData(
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
      await getLocationManagerUserData(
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
    await getLocationManagerUserData(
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
      updateLocationManagerUserData('dummyFilterCompanyId', filterCompanyId);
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
      updateLocationManagerUserData('dummyFilterLocationId', filterLocationId);
    }

    setFilterShow(true);
  };

  const clearFilterDataFns = async (type) => {
    setFilterShow(false);
    if (type === 'reset') {
      await getLocationManagerUserData(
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
      if (checkRolePermission('superAdmin', authTokenData?.roles)) {
        updateLocationManagerUserData('dummyFilterCompanyId', '');
        updateLocationManagerUserData('dummyFilterLocationId', '');
      } else {
        updateLocationManagerUserData('dummyFilterLocationId', '');
      }
    }
  };

  const onApplyFilter = async () => {
    setFilterShow(false);
    await getLocationManagerUserData(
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
    updateLocationManagerUserData(type, value);
  };

  const onShowMoreClick = async () => {
    await getLocationManagerUserData(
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
        ...locationManagerUserCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}
      {(Array.isArray(locationManagerUserData) &&
        locationManagerUserData.length > 0) ||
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
                placeholder={'Search by user name or mobile'}
                textFieldStyle={locationManagerUserCardList_style.searchFiledSx}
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

            {checkRolePermission('superAdmin_admin', authTokenData?.roles) && (
              <Grid item xs={2}>
                <Box
                  sx={locationManagerUserCardList_style.filterBoxSx}
                  display="flex"
                  justifyContent="center"
                  onClick={() => handleDrawerOpen()}
                >
                  {(checkRolePermission('superAdmin', authTokenData?.roles) &&
                    (filterCompanyId?.length > 0 ||
                      filterLocationId?.length > 0)) ||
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
            )}
          </Grid>
        </Box>
      ) : null}

      {/* Skeleton Loader */}
      <Box sx={locationManagerUserCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(locationManagerUserData) &&
        locationManagerUserData?.length > 0 && (
          <Box>
            {totalLocationManagerUserDataCount && (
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
                {totalLocationManagerUserDataCount > 1
                  ? `${totalLocationManagerUserDataCount} users`
                  : `${totalLocationManagerUserDataCount} user`}
              </Typography>
            )}
            {locationManagerUserData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <ListCard
                  name={data?.name ?? ''}
                  description={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.companyName
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? data?.locationName
                        : `${data?.countryCode + ' ' + data?.mobileNumber}`
                  }
                  descriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'company'
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? 'location'
                        : 'mobile'
                  }
                  secondDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.locationName
                      : checkRolePermission('admin', authTokenData?.roles)
                        ? `${data?.countryCode + ' ' + data?.mobileNumber}`
                        : ''
                  }
                  secondDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'location'
                      : checkRolePermission('admin', authTokenData?.roles)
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
                      'superAdmin_admin',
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

            {totalLocationManagerUserDataCount > 0 &&
            totalLocationManagerUserDataCount >
              locationManagerUserData?.length ? (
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
      Array.isArray(locationManagerUserData) &&
      locationManagerUserData?.length === 0 ? (
        search?.length > 0 ||
        (checkRolePermission('superAdmin', authTokenData?.roles) &&
          (filterCompanyId || filterLocationId)) ||
        (checkRolePermission('admin', authTokenData?.roles) &&
          filterLocationId) ? (
          <EmptyState
            IconRequired={<LocationManagerWithSearchEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead={
              checkRolePermission('superAdmin_admin', authTokenData?.roles)
                ? 'No location manager users were found with the current search or filter.'
                : 'No location manager users were found with the current search.'
            }
          />
        ) : (
          <EmptyState
            IconRequired={<LocationManagerEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No location manager users were found"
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
        subTitle={`Are you sure, You want delete ${locationManagerUserName}?`}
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

LocationManagerUserCardList.propTypes = {
  className: PropTypes.string,
  rootStyle: PropTypes.object,
};

export { LocationManagerUserCardList };
