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
import { worksheetScreen_style } from './style';

export default function Worksheet(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const { getWorksheetData, worksheetState, updateWorksheetData } =
    useWorksheet();

  const { getWorkSheetStatusMasterData } = useMaster();

  const { statusId } = worksheetState;

  const addWorksheet = async () => {
    updateWorksheetData('worksheetDate', getCurrentDateOfMonth('YYYY-MM-DD'));
    navigate(petroleumRoutes?.addWorksheet);
  };

  // EDIT WORKSHEET FUNCTION
  const editClick = (worksheetId) => {
    navigate(`/worksheet/${worksheetId}`);
  };

  const backToFnc = () => {
    // navigate(-1);
    navigate(petroleumRoutes?.home);
  };

  const initialCall = async () => {
    // GET WORKSHEET STATUS DATA
    await getWorkSheetStatusMasterData(
      checkRolePermission(
        'superAdmin_admin_locationManager_branchManager',
        authTokenData?.roles,
      )
        ? 'managerListFilter'
        : 'employeeListFilter',
    );

    let startDateOfMonth = getStartDateOfMonth('YYYY-MM-DD') ?? '';
    let currentDateOfMonthRes = getCurrentDateOfMonth('YYYY-MM-DD') ?? '';
    let initialStatusId = checkRolePermission(
      'superAdmin_admin_locationManager_branchManager',
      authTokenData?.roles,
    )
      ? statusId > 0
        ? statusId
        : 2
      : 0;

    await getWorksheetData(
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
      initialStatusId,
      false,
    );
  };

  // GET INITIAL DATA
  useEffect(() => {
    initialCall();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={worksheetScreen_style.boxRootSx}>
        <Screenlayout
          title="Worksheet"
          className={`class ${className}`}
          backRequired
          backRouteFnc={backToFnc}
          notshowFooter={true}
          buttonName={'Add'}
          buttonFnc={addWorksheet}
          buttonRequired={
            checkRolePermission('branchManager_employee', authTokenData?.roles)
              ? true
              : false
          }
        >
          <WorksheetCardList editClick={editClick} />
        </Screenlayout>
      </Box>
    </Box>
  );
}
