import { Box, Grid, Typography } from '@mui/material';
import { useCreditCustomer } from '@petroleum/store/creditCustomer';
import {
  getDueStatusInDays,
  getDueStatusInWords,
  numberToRupeeFormat,
} from '@petroleum/utils';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { getDateFormatToString } from '../../../dayjs';
import { CreditTransactionEmptyState } from '../../atoms';
import { DateRangePicker } from '../../atoms/datePicker';
import { CreditTransactionCard } from '../creditTransactionCard';
import { CreditTransactionDataCard } from '../creditTransactionDataCard';
import { EmptyState } from '../emptyState';
import { LoadMoreComponent } from '../loadMoreComponent';
import { SkeletonCard } from '../skeletonCard';
import { creditTransactionCardList_style } from './style';

function CreditTransactionCardList(props) {
  const {
    className = '',
    credit_customer_id = '',
    rootStyle = {},
    editClick,
    ...rest
  } = props;
  const navigate = useNavigate();

  const {
    creditCustomerState,
    transactionListLoading,
    updateAttendanceData,
    getCreditTransactionData,
  } = useCreditCustomer();

  const {
    creditTransaction,
    name,
    countryCode,
    mobileNumber,
    creditLimit,
    purchasedAmount,
    dueDate,
    dueDatee,
    createdAt,
    updatedAt,
    profilePicture,
    statusId,
    statusName,
  } = creditCustomerState;

  const {
    offset,
    limit,
    fromDate,
    toDate,
    transactionType,
    creditTransactionData,
    totalCreditTransactionDataCount,
  } = creditTransaction;

  const setViewData = async (value) => {
    navigate(
      `/creditCustomer/${credit_customer_id}/edit/creditTransaction/${value?.transactionId}`,
    );
  };

  const onDateFilter = async (type, value) => {
    if (type === 'fromDate') {
      await getCreditTransactionData(
        0,
        10,
        credit_customer_id,
        transactionType ?? 0,
        value ?? '',
        toDate ?? '',
        false,
      );
    } else if (type === 'toDate') {
      if (new Date(fromDate) > value) {
        updateAttendanceData('toDate', toDate);
        return toast.error('The end date must be later than the start date.');
      } else {
        await getCreditTransactionData(
          0,
          10,
          credit_customer_id,
          transactionType ?? 0,
          fromDate ?? '',
          value ?? '',
          false,
        );
      }
    }
  };

  const onShowMoreClick = async () => {
    await getCreditTransactionData(
      offset + 1,
      limit ?? 10,
      credit_customer_id,
      transactionType ?? 0,
      fromDate ?? '',
      toDate ?? '',
      true,
    );
  };

  return (
    <Box
      sx={{
        ...creditTransactionCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}

      <Box py={1}>
        <Grid container columnSpacing={2} spacing={1.5} alignItems="center">
          <Grid item xs={6}>
            <Box sx={creditTransactionCardList_style.date}>
              <DateRangePicker
                dateFormat="dd-MM-yyyy"
                startDate={fromDate ? new Date(fromDate) : ''}
                onChange={(value) => onDateFilter('fromDate', value)}
                maxDate={new Date()}
                showYearDropdown
                showMonthDropdown
              />
            </Box>
          </Grid>

          <Grid item xs={6}>
            <Box sx={creditTransactionCardList_style.date}>
              <DateRangePicker
                dateFormat="dd-MM-yyyy"
                startDate={toDate ? new Date(toDate) : ''}
                onChange={(value) => onDateFilter('toDate', value)}
                maxDate={new Date()}
                showYearDropdown
                showMonthDropdown
              />
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Skeleton Loader */}
      <Box sx={creditTransactionCardList_style.reportBoxSX}>
        {transactionListLoading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {transactionListLoading === false && transactionListLoading !== null && (
        <Box>
          <Box key={'userProfileCard'} pb={1.5} pt={1}>
            <CreditTransactionDataCard
              status={statusName}
              imageURL={profilePicture}
              name={name ?? ''}
              mobileNumber={`${countryCode + ' ' + mobileNumber}`}
              creditLimit={numberToRupeeFormat(creditLimit)}
              purchasedAmount={numberToRupeeFormat(purchasedAmount)}
              date={dueDatee}
              dueIn={getDueStatusInWords(dueDatee)}
              createdDate={
                createdAt ? getDateFormatToString(createdAt, 'lll') : ''
              }
              updatedAt={
                updatedAt ? getDateFormatToString(updatedAt, 'lll') : ''
              }
              viewImage={false}
              customCSSBg={
                statusId === 1
                  ? { bgcolor: 'green.200', borderRadius: 2 }
                  : statusId === 2
                    ? { bgcolor: 'orangeTints.200', borderRadius: 2 }
                    : statusId === 3
                      ? { bgcolor: 'error.200', borderRadius: 2 }
                      : false
              }
              customCSSBgOverDue={
                getDueStatusInDays(dueDatee) === 0
                  ? { bgcolor: 'orangeTints.200', borderRadius: 2 }
                  : getDueStatusInDays(dueDatee) > 1
                    ? { bgcolor: 'green.200', borderRadius: 2 }
                    : getDueStatusInDays(dueDatee) < 1
                      ? { bgcolor: 'error.200', borderRadius: 2 }
                      : false
              }
              customCSSText={'#fff'}
            />
          </Box>
        </Box>
      )}

      {transactionListLoading === false &&
        transactionListLoading !== null &&
        creditTransactionData?.length > 0 && (
          <Box>
            {totalCreditTransactionDataCount && (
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
                {totalCreditTransactionDataCount > 1
                  ? `${totalCreditTransactionDataCount} transactions`
                  : `${totalCreditTransactionDataCount} transaction`}
              </Typography>
            )}
            {creditTransactionData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <CreditTransactionCard
                  transactionType={data?.transactionTypeId}
                  transactionDate={data?.transactionDate ?? ''}
                  transactionAmount={`${numberToRupeeFormat(data?.totalAmount)} (${data?.transactionTypeName})`}
                  objectData={data}
                  setViewData={setViewData}
                />
              </Box>
            ))}

            {totalCreditTransactionDataCount > 0 &&
            totalCreditTransactionDataCount > creditTransactionData?.length ? (
              <LoadMoreComponent
                label="Show more transactions..."
                onShowMoreClick={onShowMoreClick}
                loading={transactionListLoading}
              />
            ) : (
              <></>
            )}
          </Box>
        )}

      {transactionListLoading === false &&
        transactionListLoading !== null &&
        creditTransactionData?.length === 0 && (
          <EmptyState
            IconRequired={<CreditTransactionEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No transaction were found with the current date range."
          />
        )}
    </Box>
  );
}

export { CreditTransactionCardList };
