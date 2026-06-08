import { Box, Grid, Typography } from '@mui/material';
import { useFuelStockAudit } from '@petroleum/store/fuelStockAudit';
import {
  checkRolePermission,
  localStorageKeys,
  numberToRupeeFormat,
  parseJwt,
} from '@petroleum/utils';
import toast from 'react-hot-toast';
import { getDateFormatToString } from '../../../dayjs';
import { FuelStockEmptyState } from '../../atoms';
import { DateRangePicker } from '../../atoms/datePicker';
import { EmptyState } from '../emptyState';
import { FuelStockAuditCard } from '../fuelStockAuditCard';
import { LoadMoreComponent } from '../loadMoreComponent';
import { SkeletonCard } from '../skeletonCard';
import { fuelStockAuditCardList_style } from './style';

function FuelStockAuditCardList(props) {
  const { className = '', branch_id = '', rootStyle = {}, ...rest } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const {
    fuelStockAuditState,
    getFuelStockAuditData,
    updateFuelStockAuditData,
    loading,
  } = useFuelStockAudit();

  const {
    fromDate,
    toDate,
    offset,
    limit,
    fuelTypeId,
    availableFuelTypeData,
    fuelStockAuditData,
    totalFuelStockAuditDataCount,
  } = fuelStockAuditState;

  const viewClick = async (value) => {
    //
  };

  const onDateFilter = async (type, value) => {
    if (type === 'fromDate') {
      await getFuelStockAuditData(
        0,
        10,
        branch_id,
        value ?? '',
        toDate ?? '',
        fuelTypeId,
        false,
      );
    } else if (type === 'toDate') {
      if (new Date(fromDate) > value) {
        updateFuelStockAuditData('toDate', toDate);
        return toast.error('The end date must be later than the start date.');
      } else {
        await getFuelStockAuditData(
          0,
          10,
          branch_id,
          fromDate ?? '',
          value ?? '',
          fuelTypeId,
          false,
        );
      }
    }
  };

  const onStatusFilter = async (value) => {
    await updateFuelStockAuditData('fuelTypeId', value);
    await getFuelStockAuditData(
      0,
      10,
      branch_id,
      fromDate ?? '',
      toDate ?? '',
      value ?? 0,
      false,
    );
  };

  const onShowMoreClick = async () => {
    await getFuelStockAuditData(
      offset + 1,
      limit ?? 10,
      branch_id,
      fromDate ?? '',
      toDate ?? '',
      fuelTypeId ?? 0,
      true,
    );
  };

  const viewDetailsClick = (val) => {
    //
  };

  return (
    <Box
      sx={{
        ...fuelStockAuditCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}

      <Box py={1}>
        <Grid container columnSpacing={2} spacing={1.5} alignItems="center">
          <Grid item xs={6}>
            <Box sx={fuelStockAuditCardList_style.date}>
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
            <Box sx={fuelStockAuditCardList_style.date}>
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

          <Grid item xs={12} sx={{ paddingTop: '0px' }}>
            <Box sx={fuelStockAuditCardList_style.suggestionSx}>
              {availableFuelTypeData &&
                availableFuelTypeData.map((val, i) => (
                  <Box
                    id={val?.value}
                    key={i}
                    sx={{
                      ...fuelStockAuditCardList_style.boxSx,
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
        </Grid>
      </Box>

      {/* Skeleton Loader */}
      <Box sx={fuelStockAuditCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(fuelStockAuditData) &&
        fuelStockAuditData?.length > 0 && (
          <Box>
            {totalFuelStockAuditDataCount && (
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
                {totalFuelStockAuditDataCount > 1
                  ? `${totalFuelStockAuditDataCount} fuel stock histories`
                  : `${totalFuelStockAuditDataCount} fuel stock history`}
              </Typography>
            )}
            {fuelStockAuditData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <FuelStockAuditCard
                  fuelTypeName={data?.fuelTypeName ?? ''}
                  auditDate={
                    data?.createdAt
                      ? getDateFormatToString(
                          data?.createdAt,
                          'DD MMM YYYY, hh:mm A',
                        )
                      : ''
                  }
                  amount={data?.amount ? numberToRupeeFormat(data?.amount) : ''}
                  initialStock={data?.initialStock}
                  purchaseStock={data?.purchaseStock}
                  closingStock={data?.closingStock}
                  createdBy={`${data?.createdByName} (${data?.createdByRoleName})`}
                  objectData={data}
                  viewClick={viewClick}
                  options={
                    checkRolePermission(
                      'superAdmin_admin_locationManager_branchManager',
                      authTokenData?.roles,
                    )
                      ? ['View Details']
                      : []
                  }
                  viewDetailsClick={viewDetailsClick}
                />
              </Box>
            ))}

            {totalFuelStockAuditDataCount > 0 &&
            totalFuelStockAuditDataCount > fuelStockAuditData?.length ? (
              <LoadMoreComponent
                label="Show more histories..."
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
        Array.isArray(fuelStockAuditData) &&
        fuelStockAuditData?.length === 0 && (
          <EmptyState
            IconRequired={<FuelStockEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No fuel stock history were found with the current filter."
          />
        )}
    </Box>
  );
}

export { FuelStockAuditCardList };
