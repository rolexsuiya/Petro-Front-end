import { Box, Grid, Typography } from '@mui/material';
import { useMaster } from '@petroleum/store/master';
import { usePriceAudit } from '@petroleum/store/priceAudit';
import { localStorageKeys, parseJwt } from '@petroleum/utils';
import toast from 'react-hot-toast';
import { getDateFormatToString } from '../../../dayjs';
import { DateRangePicker } from '../../atoms/datePicker';
import { PriceAuditEmptyStateIcon } from '../../atoms/icons/iconSet4';
import { EmptyState } from '../emptyState';
import { LoadMoreComponent } from '../loadMoreComponent';
import { PriceAuditCard } from '../priceAuditCard';
import { PriceAuditLocationCard } from '../priceAuditLocationCard';
import { SkeletonCard } from '../skeletonCard';
import { priceAuditCardList_style } from './style';

function PriceAuditCardList(props) {
  const { className = '', location_id = '', rootStyle = {}, ...rest } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const { priceAuditState, loading, updatePriceAuditData, getPriceAuditData } =
    usePriceAudit();

  const {
    offset,
    limit,
    fromDate,
    toDate,
    fuelTypeId,
    locationData,
    priceAuditData,
    totalPriceAuditDataCount,
  } = priceAuditState;

  const { masterState } = useMaster();
  const { pumpTypeMasterData } = masterState;

  const onDateFilter = async (type, value) => {
    if (type === 'fromDate') {
      await getPriceAuditData(
        0,
        10,
        location_id,
        value ?? '',
        toDate ?? '',
        fuelTypeId ?? 0,
        false,
      );
    } else if (type === 'toDate') {
      if (new Date(fromDate) > value) {
        updatePriceAuditData('toDate', toDate);
        return toast.error('The end date must be later than the start date.');
      } else {
        await getPriceAuditData(
          0,
          10,
          location_id,
          fromDate ?? '',
          value ?? '',
          fuelTypeId ?? 0,
          false,
        );
      }
    }
  };

  const onStatusFilter = async (value) => {
    await updatePriceAuditData('statusId', value);
    await getPriceAuditData(
      0,
      10,
      location_id,
      fromDate ?? '',
      toDate ?? '',
      value ?? 0,
      false,
    );
  };

  const onShowMoreClick = async () => {
    await getPriceAuditData(
      offset + 1,
      limit ?? 10,
      location_id,
      fromDate ?? '',
      toDate ?? '',
      fuelTypeId ?? 0,
      true,
    );
  };

  return (
    <Box
      sx={{
        ...priceAuditCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}

      <Box py={1}>
        <Grid container columnSpacing={2} spacing={1.5} alignItems="center">
          <Grid item xs={12} sx={{ paddingTop: '16px' }}>
            <Box sx={priceAuditCardList_style.suggestionSx}>
              {pumpTypeMasterData &&
                pumpTypeMasterData.map((val, i) => (
                  <Box
                    id={val?.value}
                    key={i}
                    sx={{
                      ...priceAuditCardList_style.boxSx,
                      fontSize: '10px',
                      borderColor:
                        fuelTypeId === val?.value ? 'primary.main' : 'grey.400',
                      backgroundColor:
                        fuelTypeId === val?.value
                          ? 'primary.main'
                          : 'common.white',
                      color:
                        fuelTypeId === val?.value
                          ? 'common.white'
                          : 'common.black300',
                      fontWeight: 500,
                      padding: '6px 10px',
                    }}
                    onClick={() => onStatusFilter(val?.value)}
                  >
                    {val?.label}
                  </Box>
                ))}
            </Box>
          </Grid>

          <Grid item xs={6}>
            <Box sx={priceAuditCardList_style.date}>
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
            <Box sx={priceAuditCardList_style.date}>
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
      <Box sx={priceAuditCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(priceAuditData) &&
        priceAuditData?.length > 0 && (
          <Box>
            <Box key={'userProfileCard'} pb={1.5}>
              <PriceAuditLocationCard
                companyName={locationData?.companyName ?? ''}
                locationName={locationData?.locationName ?? ''}
                locationAddress={locationData?.locationAddress}
              />
            </Box>

            {totalPriceAuditDataCount > 0 && (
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
                {totalPriceAuditDataCount > 1
                  ? `${totalPriceAuditDataCount} price logs`
                  : `${totalPriceAuditDataCount} price log`}
              </Typography>
            )}
            {priceAuditData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <PriceAuditCard
                  name={data?.createdBy}
                  roleName={data?.roleName}
                  createdDate={
                    data?.createdAt
                      ? getDateFormatToString(data?.createdAt, 'lll')
                      : ''
                  }
                  fuelName={data?.fuelTypeName}
                  initialPrice={data?.initialPrice ?? 0}
                  updatedPrice={data?.updatedPrice ?? 0}
                  priceDifference={data?.priceDifference ?? 0}
                  isInitialPrice={data?.isInitialPrice}
                />
              </Box>
            ))}

            {totalPriceAuditDataCount > 0 &&
            totalPriceAuditDataCount > priceAuditData?.length ? (
              <LoadMoreComponent
                label="Show more logs..."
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
        Array.isArray(priceAuditData) &&
        priceAuditData?.length === 0 && (
          <EmptyState
            IconRequired={<PriceAuditEmptyStateIcon />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No price log were found with the current filter."
          />
        )}
    </Box>
  );
}
export { PriceAuditCardList };

