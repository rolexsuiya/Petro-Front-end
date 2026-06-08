import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useMaster } from '@petroleum/store/master';
import { useWorksheet } from '@petroleum/store/worksheet';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import { WorksheetCardList } from '@petroleum/ui/components/worksheetCardList';
import {
  checkRolePermission,
  getCurrentDateOfMonth,
  getStartDateOfMonth,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { attendanceScreen_style } from './style';
import { AttendanceCardList } from '@petroleum/ui/components';
import { useAttendance } from '@petroleum/store/attendance';

export default function Attendance(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const { getAttendanceStatsData, attendanceState } = useAttendance();

  const { fromDate, toDate } = attendanceState;

  // GO TO ATTENDANCE DETAIL FUNCTION
  const editClick = (employeeId) => {
    navigate(`/attendance/${employeeId}`);
  };

  const backToFnc = () => {
    navigate(-1);
  };

  const initialCall = async () => {
    // GET ATTENDANCE STATS DATA
    let startDateOfMonth = fromDate
      ? fromDate
      : (getStartDateOfMonth('YYYY-MM-DD') ?? '');
    let currentDateOfMonthRes = toDate
      ? toDate
      : (getCurrentDateOfMonth('YYYY-MM-DD') ?? '');

    await getAttendanceStatsData(
      0,
      10,
      '',
      checkRolePermission('superAdmin', authTokenData?.roles)
        ? ''
        : (authTokenData?.companyId ?? ''),
      checkRolePermission('superAdmin_admin', authTokenData?.roles)
        ? ''
        : (authTokenData?.locationId ?? ''),
      checkRolePermission(
        'superAdmin_admin_locationManager',
        authTokenData?.roles,
      )
        ? ''
        : (authTokenData?.branchId ?? ''),
      checkRolePermission(
        'superAdmin_admin_locationManager_branchManager',
        authTokenData?.roles,
      )
        ? ''
        : (authTokenData?.userProfileId ?? ''),
      startDateOfMonth ?? '',
      currentDateOfMonthRes ?? '',
      false,
    );
  };

  // GET INITIAL DATA
  useEffect(() => {
    initialCall();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={attendanceScreen_style.boxRootSx}>
        <Screenlayout
          title="Attendance"
          className={`class ${className}`}
          backRequired
          backRouteFnc={backToFnc}
          notshowFooter={true}
        >
          <AttendanceCardList editClick={editClick} />
        </Screenlayout>
      </Box>
    </Box>
  );
}
