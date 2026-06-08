import { Badge, Box, Grid, Typography } from '@mui/material';
import { useContract } from '@petroleum/store/contract';
import { useMaster } from '@petroleum/store/master';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useDebounceFn } from 'ahooks';
import moment from 'moment';
import PropTypes from 'prop-types';
import { useState } from 'react';
import {
  CloseIcon,
  ContractEmptyState,
  ContractWithSearchEmptyState,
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
import { contractCardList_style } from './style';

function ContractCardList(props) {
  const { className = '', rootStyle = {}, editClick, ...rest } = props;

  const [alertOpen, setAlertOpen] = useState();
  const [filterShow, setFilterShow] = useState(false);

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const {
    contractState,
    loading,
    deleteLoading,
    updateContractData,
    getContractData,
    deleteContract,
  } = useContract();

  const {
    contractData,
    totalContractDataCount,
    offset,
    limit,
    search,
    deleteContractData,
    dummyFilterCompanyId,
    filterCompanyId,
  } = contractState;
  const { companyContractId, contractId } = deleteContractData;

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

  // SET EDIT DATA
  const setViewData = async (value) => {
    editClick(value?.id);
  };

  // SET DELETE DATA TO STORE & OPEN DELETE MODAL
  const setDeleteData = async (value) => {
    await updateContractData('deleteContractData', {
      companyContractId: value?.companyContractId ?? '',
      contractId: value?.id ?? '',
    });
    setAlertOpen(true);
  };

  // DELETE MODAL CLOSE FUNCTION
  const onClose = () => {
    setAlertOpen(false);
    updateContractData('deleteContractData', {
      companyContractId: '',
      contractId: '',
    });
  };

  // DELETE CONTRACT FUNCTION
  const deleteClick = async () => {
    const resCode = await deleteContract(contractId);
    if (resCode === 200) {
      onClose();
      getContractData(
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

  // SEARCH CONTRACT FUNCTION

  const setOnSearchFnc = async (value) => {
    updateContractData('search', value);
    if (value?.length === 0) {
      // Cancel the debounced search when clearing the input
      cancelDebouncedSearch();
      await getContractData(
        0,
        10,
        value,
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
      await getContractData(
        0,
        10,
        value,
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

  // SEARCH CONTRACT CLEAR FUNCTION
  const handleSearchClear = async () => {
    await getContractData(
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

  // FILTER DRAWER OPEN FUNCTION
  const handleDrawerOpen = async () => {
    await getCompanyMasterData();
    updateContractData('dummyFilterCompanyId', filterCompanyId);
    setFilterShow(true);
  };

  // FILTER DRAWER CLEAR FUNCTION
  const clearFilterDataFns = async (type) => {
    setFilterShow(false);
    if (type === 'reset') {
      await getContractData(
        0,
        10,
        search ?? '',
        checkRolePermission('superAdmin', authTokenData?.roles)
          ? ''
          : (authTokenData?.companyId ?? ''),
        false,
      );
    } else {
      updateContractData('dummyFilterCompanyId', '');
    }
  };

  // FILTER APPLY FUNCTION
  const onApplyFilter = async () => {
    setFilterShow(false);
    await getContractData(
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

  // FILTER DRAWER DATA UPDATE
  const handleClickFunction = (type, value) => {
    updateContractData(type, value);
  };

  const onShowMoreClick = async () => {
    await getContractData(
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
        ...contractCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}
      {(Array.isArray(contractData) && contractData.length > 0) ||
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
                placeholder={'Search by contract name'}
                textFieldStyle={contractCardList_style.searchFiledSx}
                onChange={(e) => setOnSearchFnc(e?.target.value)}
                value={search}
                startAdornment={!search?.length > 0 && <SearchIcon />}
                endAdornment={
                  search?.length > 0 && (
                    <Box onClick={handleSearchClear} sx={{ cursor: 'pointer' }}>
                      <CloseIcon />
                    </Box>
                  )
                }
              />
            </Grid>

            {checkRolePermission('superAdmin', authTokenData?.roles) && (
              <Grid item xs={2}>
                <Box
                  sx={contractCardList_style.filterBoxSx}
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
      <Box sx={contractCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(contractData) &&
        contractData?.length > 0 && (
          <Box>
            {totalContractDataCount && (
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
                {totalContractDataCount > 1
                  ? `${totalContractDataCount} contracts`
                  : `${totalContractDataCount} contract`}
              </Typography>
            )}

            {contractData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <ListCard
                  name={data?.companyContractId}
                  description={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.companyName
                      : data?.contractTotalAmount
                  }
                  descriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'company'
                      : 'amount'
                  }
                  secondDescription={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? data?.contractTotalAmount
                      : ''
                  }
                  secondDescriptionIconName={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? 'amount'
                      : ''
                  }
                  createdDate={
                    data?.contractStartDate + ' to ' + data?.contractEndDate
                  }
                  imageURL={data?.mouURL ?? ''}
                  status={
                    moment(new Date(data?.contractEndDate)).isSame(
                      moment(),
                      'day',
                    ) ||
                    moment(new Date(data?.contractEndDate)).isAfter(
                      moment(),
                      'day',
                    )
                      ? 'Active'
                      : 'Expired'
                  }
                  objectData={data}
                  setViewData={setViewData}
                  setDeleteData={setDeleteData}
                  options={
                    checkRolePermission('superAdmin', authTokenData?.roles)
                      ? ['View', 'Delete']
                      : ['View']
                  }
                />
              </Box>
            ))}

            {totalContractDataCount > 0 &&
            totalContractDataCount > contractData?.length ? (
              <LoadMoreComponent
                label="Show more contracts..."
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
      Array.isArray(contractData) &&
      contractData?.length === 0 ? (
        search?.length > 0 || filterCompanyId ? (
          <EmptyState
            IconRequired={<ContractWithSearchEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead={
              checkRolePermission('superAdmin', authTokenData?.roles)
                ? 'No contracts were found with the current search or filter.'
                : 'No contracts were found with the current search.'
            }
          />
        ) : (
          <EmptyState
            IconRequired={<ContractEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No contracts were found."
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
        subTitle={`Are you sure, You want delete ${companyContractId} contract?`}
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
        loading={loading}
      />
    </Box>
  );
}

ContractCardList.propTypes = {
  className: PropTypes.string,
  rootStyle: PropTypes.object,
};

export { ContractCardList };
