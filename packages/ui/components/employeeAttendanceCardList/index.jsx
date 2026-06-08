import { Box, Grid, Typography } from '@mui/material';
import { useAttendance } from '@petroleum/store/attendance';
import {
  checkRolePermission,
  convertSecsToHours,
  localStorageKeys,
  numberToRupeeFormat,
  parseJwt,
  roleConstruct,
} from '@petroleum/utils';
import toast from 'react-hot-toast';
import { getDateFormatToString } from '../../../dayjs';
import { AttendanceEmptyStateIcon } from '../../atoms';
import { DateRangePicker } from '../../atoms/datePicker';
import { AttendanceCard } from '../attendanceCard';
import { EmptyState } from '../emptyState';
import { ListCard } from '../listCard';
import { LoadMoreComponent } from '../loadMoreComponent';
import { SkeletonCard } from '../skeletonCard';
import { employeeAttendanceCardList_style } from './style';

function EmployeeAttendanceCardList(props) {
  const {
    className = '',
    employee_id = '',
    rootStyle = {},
    editClick,
    ...rest
  } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const {
    attendanceState,
    attendanceDataLoading,
    updateAttendanceData,
    getEmployeeDataById,
    getAttendanceData,
  } = useAttendance();

  const { attendancePage } = attendanceState;

  const {
    offset,
    limit,
    fromDate,
    toDate,
    employeeData,
    attendanceData,
    totalAttendanceDataCount,
  } = attendancePage;

  const setViewData = async (value) => {
    editClick(value?.worksheetId);
  };

  const onDateFilter = async (type, value) => {
    if (type === 'fromDate') {
      // GET EMPLOYEE DATA
      const resCode = await getEmployeeDataById(
        value ?? '',
        toDate ?? '',
        employee_id,
      );
      if (resCode === 200) {
        await getAttendanceData(
          0,
          10,
          employee_id,
          value ?? '',
          toDate ?? '',
          false,
        );
      }
    } else if (type === 'toDate') {
      if (new Date(fromDate) > value) {
        updateAttendanceData('toDate', toDate);
        return toast.error('The end date must be later than the start date.');
      } else {
        // GET EMPLOYEE DATA
        const resCode = await getEmployeeDataById(
          fromDate ?? '',
          value ?? '',
          employee_id,
        );
        if (resCode === 200) {
          await getAttendanceData(
            0,
            10,
            employee_id,
            fromDate ?? '',
            value ?? '',
            false,
          );
        }
      }
    }
  };

  const onShowMoreClick = async () => {
    await getAttendanceData(
      offset + 1,
      limit ?? 10,
      employee_id,
      fromDate ?? '',
      toDate ?? '',
      true,
    );
  };

  return (
    <Box
      sx={{
        ...employeeAttendanceCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Search filter UI */}

      <Box py={1}>
        <Grid container columnSpacing={2} spacing={1.5} alignItems="center">
          <Grid item xs={6}>
            <Box sx={employeeAttendanceCardList_style.date}>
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
            <Box sx={employeeAttendanceCardList_style.date}>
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
      <Box sx={employeeAttendanceCardList_style.reportBoxSX}>
        {attendanceDataLoading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {attendanceDataLoading === false &&
        attendanceDataLoading !== null &&
        Array.isArray(attendanceData) &&
        attendanceData?.length > 0 && (
          <Box>
            <Box key={'userProfileCard'} pb={1.5}>
              <ListCard
                userProfileCard
                name={employeeData?.userProfileName ?? ''}
                workingHours={convertSecsToHours(
                  employeeData?.totalWorkingHoursInSecs,
                )}
                collectedAmount={
                  employeeData?.roleNameData?.includes('Fuel Pump Attendant')
                    ? numberToRupeeFormat(employeeData?.totalAmountSum)
                    : ''
                }
                collectedAmountData={
                  employeeData?.roleNameData?.includes('Fuel Pump Attendant')
                    ? true
                    : false
                }
                description={
                  checkRolePermission('superAdmin', authTokenData?.roles)
                    ? employeeData?.companyName
                    : checkRolePermission('admin', authTokenData?.roles)
                      ? employeeData?.locationName
                      : checkRolePermission(
                            'locationManager',
                            authTokenData?.roles,
                          )
                        ? employeeData?.branchName
                        : checkRolePermission(
                              'branchManager',
                              authTokenData?.roles,
                            )
                          ? `${employeeData?.countryCode + ' ' + employeeData?.mobileNumber}`
                          : roleConstruct(employeeData?.roleName)
                }
                descriptionIconName={
                  checkRolePermission('superAdmin', authTokenData?.roles)
                    ? 'company'
                    : checkRolePermission('admin', authTokenData?.roles)
                      ? 'location'
                      : checkRolePermission(
                            'locationManager',
                            authTokenData?.roles,
                          )
                        ? 'branch'
                        : checkRolePermission(
                              'branchManager',
                              authTokenData?.roles,
                            )
                          ? 'mobile'
                          : 'role'
                }
                secondDescription={
                  checkRolePermission('superAdmin', authTokenData?.roles)
                    ? employeeData?.locationName
                    : checkRolePermission('admin', authTokenData?.roles)
                      ? employeeData?.branchName
                      : checkRolePermission(
                            'locationManager',
                            authTokenData?.roles,
                          )
                        ? `${employeeData?.countryCode + ' ' + employeeData?.mobileNumber}`
                        : checkRolePermission(
                              'branchManager',
                              authTokenData?.roles,
                            )
                          ? roleConstruct(employeeData?.roleName)
                          : ''
                }
                secondDescriptionIconName={
                  checkRolePermission('superAdmin', authTokenData?.roles)
                    ? 'location'
                    : checkRolePermission('admin', authTokenData?.roles)
                      ? 'branch'
                      : checkRolePermission(
                            'locationManager',
                            authTokenData?.roles,
                          )
                        ? 'mobile'
                        : checkRolePermission(
                              'branchManager',
                              authTokenData?.roles,
                            )
                          ? 'role'
                          : ''
                }
                thirdDescription={
                  checkRolePermission('superAdmin', authTokenData?.roles)
                    ? employeeData?.branchName
                    : checkRolePermission('admin', authTokenData?.roles)
                      ? `${employeeData?.countryCode + ' ' + employeeData?.mobileNumber}`
                      : checkRolePermission(
                            'locationManager',
                            authTokenData?.roles,
                          )
                        ? roleConstruct(employeeData?.roleName)
                        : ''
                }
                thirdDescriptionIconName={
                  checkRolePermission('superAdmin', authTokenData?.roles)
                    ? 'branch'
                    : checkRolePermission('admin', authTokenData?.roles)
                      ? 'mobile'
                      : checkRolePermission(
                            'locationManager',
                            authTokenData?.roles,
                          )
                        ? 'role'
                        : ''
                }
                fourthDescription={
                  checkRolePermission('superAdmin', authTokenData?.roles)
                    ? `${employeeData?.countryCode + ' ' + employeeData?.mobileNumber}`
                    : checkRolePermission('admin', authTokenData?.roles)
                      ? roleConstruct(employeeData?.roleName)
                      : ''
                }
                fourthDescriptionIconName={
                  checkRolePermission('superAdmin', authTokenData?.roles)
                    ? 'mobile'
                    : checkRolePermission('admin', authTokenData?.roles)
                      ? 'role'
                      : ''
                }
                createdDate={
                  employeeData?.createdAt
                    ? getDateFormatToString(employeeData?.createdAt, 'lll')
                    : ''
                }
                updatedAt={
                  employeeData?.updatedAt
                    ? getDateFormatToString(employeeData?.updatedAt, 'lll')
                    : ''
                }
                status={employeeData?.statusName}
                imageURL={employeeData?.profilePicture}
                viewImage={false}
              />
            </Box>

            {totalAttendanceDataCount && (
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
                {totalAttendanceDataCount > 1
                  ? `${totalAttendanceDataCount} attendances`
                  : `${totalAttendanceDataCount} attendance`}
              </Typography>
            )}
            {attendanceData.map((data, i) => (
              <Box key={i} pb={1.5}>
                <AttendanceCard
                  name={data?.worksheetDate ?? ''}
                  workingHours={convertSecsToHours(data?.totalWorkingHours)}
                  collectedAmount={
                    data?.worksheetRoleId === 6
                      ? numberToRupeeFormat(data?.totalAmount)
                      : ''
                  }
                  collectedAmountIconName={
                    data?.worksheetRoleId === 6
                      ? numberToRupeeFormat(data?.totalAmount)
                      : ''
                  }
                  roleName={data?.worksheetRoleName}
                  objectData={data}
                  setViewData={setViewData}
                />
              </Box>
            ))}

            {totalAttendanceDataCount > 0 &&
            totalAttendanceDataCount > attendanceData?.length ? (
              <LoadMoreComponent
                label="Show more attendances..."
                onShowMoreClick={onShowMoreClick}
                loading={attendanceDataLoading}
              />
            ) : (
              <></>
            )}
          </Box>
        )}

      {attendanceDataLoading === false &&
        attendanceDataLoading !== null &&
        Array.isArray(attendanceData) &&
        attendanceData?.length === 0 && (
          <EmptyState
            IconRequired={<AttendanceEmptyStateIcon />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No attendance were found with the current filter."
          />
        )}
    </Box>
  );
}

export { EmployeeAttendanceCardList };
