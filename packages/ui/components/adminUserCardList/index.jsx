import { Badge, Box, Grid, Typography } from '@mui/material';
import { useAdminUser } from '@petroleum/store/adminUser';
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
  AdminUserEmptyState,
  AdminUserWithSearchEmptyState,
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
import { adminUserCardList_style } from './style';

function AdminUserCardList(props) {
  const { className = '', rootStyle = {}, editClick, ...rest } = props;

  const [alertOpen, setAlertOpen] = useState();
  const [filterShow, setFilterShow] = useState(false);

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const {
    adminUserState,
    loading,
    deleteLoading,
    updateAdminUserData,
    getAdminUserData,
    deleteAdminUser,
    adminUserStatusChange,
  } = useAdminUser();

  const {
    adminUserData,
    totalAdminUserDataCount,
    offset,
    limit,
    search,
    deleteAdminUserData,
    dummyFilterCompanyId,
    filterCompanyId,
  } = adminUserState;
  const { adminUserName, adminUserId } = deleteAdminUserData;

  const { getCompanyMasterData, masterState } = useMaster();
  const { companyMasterData } = masterState;

  const filters = [
    {
      name: 'Choose Company',
      keyName: 'dummyFilterCompanyId',
      data: companyMasterData,
      filterData: dummyFilterCompanyId,
    },
  ];

  const setEditData = async (value) => {
    editClick(value?.id);
  };

  // Status change function
  const setStatusChangeData = async (data) => {
    const resCode = await adminUserStatusChange(
      data?.id,
      data?.statusId === 1 ? 2 : 1,
    );
    if (resCode === 200) {
      const copyAdminUserData = JSON.parse(JSON.stringify(adminUserData));
      let index = adminUserData.findIndex((val) => val?.id === data?.id);
      if (index > -1) {
        copyAdminUserData[index].statusId = data?.statusId === 1 ? 2 : 1;
        copyAdminUserData[index].statusName =
          data?.statusId === 1 ? 'In Active' : 'Active';
        updateAdminUserData('adminUserData', copyAdminUserData);
      }
    }
  };

  const setDeleteData = async (value) => {
    await updateAdminUserData('deleteAdminUserData', {
      adminUserName: value?.name ?? '',
      adminUserId: value?.id ?? '',
    });
    setAlertOpen(true);
  };

  // Delete modal close function
  const onClose = () => {
    setAlertOpen(false);
    updateAdminUserData('deleteAdminUserData', {
      adminUserName: '',
      adminUserId: '',
    });
  };

  // Delete admin user function
  const deleteClick = async () => {
    const resCode = await deleteAdminUser(adminUserId);

    if (resCode === 200) {
      onClose();
      getAdminUserData(
        offset ?? 0,
        limit ?? 10,
        search ?? '',
        checkRolePermission('superAdmin', authTokenData?.roles)
          ? filterCompanyId
            ? filterCompanyId
            : ''
          : (authTokenData?.companyId ?? ''),
        false,
      );
    }
  };

  // SEARCH ADMIN USER FUNCTION
  const setOnSearchFnc = async (value) => {
    updateAdminUserData('search', value);
    if (value?.length === 0) {
      // Cancel the debounced search when clearing the input
      cancelDebouncedSearch();
      await getAdminUserData(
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
    } else {
      debouncedSearch(value);
    }
  };

  // Debounced search function using ahooks
  const { run: debouncedSearch, cancel: cancelDebouncedSearch } = useDebounceFn(
    async (value) => {
      await getAdminUserData(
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
    await getAdminUserData(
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
    updateAdminUserData('dummyFilterCompanyId', filterCompanyId);
    setFilterShow(true);
  };

  const clearFilterDataFns = async (type) => {
    setFilterShow(false);
    if (type === 'reset') {
      await getAdminUserData(
        0,
        10,
        search ?? '',
        checkRolePermission('superAdmin', authTokenData?.roles)
          ? ''
          : (authTokenData?.companyId ?? ''),
        false,
      );
    } else {
      updateAdminUserData('dummyFilterCompanyId', '');
    }
  };

  const onApplyFilter = async () => {
    setFilterShow(false);
    await getAdminUserData(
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

  const handleClickFunction = (type, value) => {
    updateAdminUserData(type, value);
  };

  const onShowMoreClick = async () => {
    await getAdminUserData(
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
        ...adminUserCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}
      {(Array.isArray(adminUserData) && adminUserData.length > 0) ||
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
                placeholder={'Search by user name or mobile'}
                textFieldStyle={adminUserCardList_style.searchFiledSx}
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
                  sx={adminUserCardList_style.filterBoxSx}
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
      <Box sx={adminUserCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(adminUserData) &&
        adminUserData?.length > 0 && (
          <Box>
            {totalAdminUserDataCount && (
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
                {totalAdminUserDataCount > 1
                  ? `${totalAdminUserDataCount} users`
                  : `${totalAdminUserDataCount} user`}
              </Typography>
            )}
            {adminUserData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <ListCard
                  name={data?.name ?? ''}
                  description={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.companyName
                      : `${data?.countryCode + ' ' + data?.mobileNumber}`
                  }
                  descriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'company'
                      : 'mobile'
                  }
                  secondDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? `${data?.countryCode + ' ' + data?.mobileNumber}`
                      : ''
                  }
                  secondDescriptionIconName={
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
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.statusId === 1 || data?.statusId === 2
                        ? ['Edit', 'Status_update', 'Delete']
                        : ['Edit', 'Delete']
                      : []
                  }
                />
              </Box>
            ))}
            {totalAdminUserDataCount > 0 &&
            totalAdminUserDataCount > adminUserData?.length ? (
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
      Array.isArray(adminUserData) &&
      adminUserData?.length === 0 ? (
        search?.length > 0 || filterCompanyId ? (
          <EmptyState
            IconRequired={<AdminUserWithSearchEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead={
              checkRolePermission('superAdmin', authTokenData?.roles)
                ? 'No admin users were found with the current search or filter.'
                : 'No admin users were found with the current search.'
            }
          />
        ) : (
          <EmptyState
            IconRequired={<AdminUserEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No admin users were found"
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
        subChildren={
          <Typography
            pb={3}
            fontWeight={400}
            fontSize={'14px'}
            textAlign="center"
          >
            <>
              Are you sure you want to delete{' '}
              <Box component="span" sx={{ fontSize: '14px', fontWeight: 600 }}>
                {adminUserName}
              </Box>{' '}
              user?
            </>
          </Typography>
        }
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

AdminUserCardList.propTypes = {
  className: PropTypes.string,
  rootStyle: PropTypes.object,
};

export { AdminUserCardList };
