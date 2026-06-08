import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useAttendance } from '@petroleum/store/attendance';
import { EmployeeAttendanceCardList } from '@petroleum/ui/components';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import { getCurrentDateOfMonth, getStartDateOfMonth } from '@petroleum/utils';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { employeeAttendanceScreen_style } from './style';

export default function EmployeeAttendance(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  // GET EMPLOYEE ID FROM PARAMS
  const { employee_id } = useParams();

  const {
    clearAttendancePageData,
    getEmployeeDataById,
    getAttendanceData,
    attendanceState,
  } = useAttendance();
  const { attendancePage } = attendanceState;

  const { fromDate, toDate } = attendancePage;

  // GO TO WORKSHEET DETAIL FUNCTION
  const editClick = (worksheetId) => {
    navigate(`/worksheet/${worksheetId}`);
  };

  const initialCall = async () => {
    if (employee_id) {
      // GET ATTENDANCE STATS DATA
      let startDateOfMonth = attendanceState?.fromDate
        ? attendanceState?.fromDate
        : fromDate
          ? fromDate
          : (getStartDateOfMonth('YYYY-MM-DD') ?? '');
      let currentDateOfMonthRes = attendanceState?.toDate
        ? attendanceState?.toDate
        : toDate
          ? toDate
          : (getCurrentDateOfMonth('YYYY-MM-DD') ?? '');

      // GET EMPLOYEE DATA
      const resCode = await getEmployeeDataById(
        startDateOfMonth,
        currentDateOfMonthRes ?? '',
        employee_id,
      );
      if (resCode === 200) {
        await getAttendanceData(
          0,
          10,
          employee_id,
          startDateOfMonth,
          currentDateOfMonthRes ?? '',
          false,
        );
      }
    } else {
      navigate(petroleumRoutes?.home);
    }
  };

  const backToFnc = () => {
    clearAttendancePageData();
    navigate(-1);
  };

  // GET INITIAL DATA
  useEffect(() => {
    initialCall();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={employeeAttendanceScreen_style.boxRootSx}>
        <Screenlayout
          title="Employee Attendance"
          className={`class ${className}`}
          backRequired
          backRouteFnc={backToFnc}
          notshowFooter={true}
        >
          <EmployeeAttendanceCardList
            editClick={editClick}
            employee_id={employee_id}
          />
        </Screenlayout>
      </Box>
    </Box>
  );
}
