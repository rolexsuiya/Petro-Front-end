import { Box, Grid, Typography } from '@mui/material';
import { useCompany } from '@petroleum/store/company';
import { useDebounceFn } from 'ahooks';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { getDateFormatToString } from '../../../dayjs';
import {
  CloseIcon,
  CompanyEmptyState,
  CompanyWithSearchEmptyState,
  Input,
  SearchIcon,
} from '../../atoms';
import { DeleteNotificationPopup } from '../deleteNotificationPopup';
import { EmptyState } from '../emptyState';
import { ListCard } from '../listCard';
import { LoadMoreComponent } from '../loadMoreComponent';
import { SkeletonCard } from '../skeletonCard';
import { companyCardList_style } from './style';

function CompanyCardList(props) {
  const { className = '', rootStyle = {}, editClick, ...rest } = props;

  const [alertOpen, setAlertOpen] = useState();

  const {
    companyState,
    loading,
    deleteLoading,
    setEditCompanyData,
    updateCompanyData,
    getCompanyData,
    deleteCompany,
    companyStatusChange,
  } = useCompany();

  const {
    companyData,
    totalCompanyDataCount,
    offset,
    limit,
    search,
    deleteCompanyData,
  } = companyState;
  const { companyName, companyId } = deleteCompanyData;

  // SET EDIT DATA & OPEN EDIT DRAWER
  const setEditData = async (value) => {
    await setEditCompanyData(value);
    editClick();
  };

  // SET DELETE DATA & OPEN DELETE MODAL
  const setDeleteData = async (value) => {
    await updateCompanyData('deleteCompanyData', {
      companyName: value?.companyName ?? '',
      companyId: value?.id ?? '',
    });
    setAlertOpen(true);
  };

  // DELETE MODAL CLOSE
  const onClose = () => {
    setAlertOpen(false);
    updateCompanyData('deleteCompanyData', {
      companyName: '',
      companyId: '',
    });
  };

  // DELETE COMPANY API CALL
  const deleteClick = async () => {
    const resCode = await deleteCompany(companyId);

    if (resCode === 200) {
      onClose();
      getCompanyData(offset ?? 0, limit ?? 10, search ?? '', false);
    }
  };

  // STATUS CHANGE FUNCTION
  const setStatusChangeData = async (data) => {
    const resCode = await companyStatusChange(data?.id, !data?.isActive);
    if (resCode === 200) {
      const copyCompanyData = JSON.parse(JSON.stringify(companyData));
      let index = companyData.findIndex((val) => val?.id === data?.id);
      if (index > -1) {
        copyCompanyData[index].isActive = !data?.isActive;
        updateCompanyData('companyData', copyCompanyData);
      }
    }
  };

  // SEARCH COMPANY FUNCTION
  const setOnSearchFnc = async (value) => {
    updateCompanyData('search', value);
    if (value?.length === 0) {
      // Cancel the debounced search when clearing the input
      cancelDebouncedSearch();

      await getCompanyData(0, 10, '', false);
    } else {
      debouncedSearch(value);
    }
  };

  // Debounced search function using ahooks
  const { run: debouncedSearch, cancel: cancelDebouncedSearch } = useDebounceFn(
    async (value) => {
      await getCompanyData(0, 10, value, false);
    },
    { wait: 1000 },
  );

  // CLEAR SEARCH FUNCTION
  const handleSearchClear = async () => {
    await getCompanyData(0, 10, '', false);
  };

  const onShowMoreClick = async () => {
    await getCompanyData(offset + 1, limit ?? 10, search ?? '', true);
  };

  return (
    <Box
      sx={{
        ...companyCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}
      {(Array.isArray(companyData) && companyData.length > 0) ||
      search?.length > 0 ? (
        <Box py={1.5}>
          <Grid container columnSpacing={2} alignItems="center">
            <Grid item xs={12}>
              <Input
                id="search"
                placeholder={'Search by company name'}
                textFieldStyle={companyCardList_style.searchFiledSx}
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
          </Grid>
        </Box>
      ) : null}

      {/* Skeleton Loader */}
      <Box sx={companyCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(companyData) &&
        companyData?.length > 0 && (
          <Box>
            {totalCompanyDataCount && (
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
                {totalCompanyDataCount > 1
                  ? `${totalCompanyDataCount} companies`
                  : `${totalCompanyDataCount} company`}
              </Typography>
            )}
            {companyData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <ListCard
                  name={data?.companyName ?? ''}
                  description={data?.companyAddress}
                  descriptionIconName={'address'}
                  createdDate={
                    data?.createdAt
                      ? getDateFormatToString(data?.createdAt, 'lll')
                      : ''
                  }
                  imageURL={data?.companyLogo ?? ''}
                  viewImage={false}
                  status={data?.isActive ? 'Active' : 'In-Active'}
                  objectData={data}
                  setEditData={setEditData}
                  setStatusChangeData={setStatusChangeData}
                  setDeleteData={setDeleteData}
                  options={['Edit', 'Status_update', 'Delete']}
                />
              </Box>
            ))}
            {totalCompanyDataCount > 0 &&
            totalCompanyDataCount > companyData?.length ? (
              <LoadMoreComponent
                label="Show more companies..."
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
      Array.isArray(companyData) &&
      companyData?.length === 0 ? (
        search?.length > 0 ? (
          <EmptyState
            IconRequired={<CompanyWithSearchEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No companies were found with the current search."
          />
        ) : (
          <EmptyState
            IconRequired={<CompanyEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No companies were found."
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
                {companyName}
              </Box>{' '}
              company?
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
    </Box>
  );
}
CompanyCardList.propTypes = {
  className: PropTypes.string,
  rootStyle: PropTypes.object,
};

export { CompanyCardList };
