import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useEmployeeUser } from '@petroleum/store/employeeUser';
import { EmployeeUserCardList } from '@petroleum/ui/components/employeeUserCardList';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { employeeUser_style } from './style';

export default function EmployeeUser(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const { loading, getEmployeeUserData, employeeUserState } = useEmployeeUser();
  const { employeeUserData } = employeeUserState;

  const addEmployeeUser = async () => {
    navigate(petroleumRoutes?.addEmployeeUser);
  };

  // EDIT EMPLOYEE USER FUNCTION
  const editClick = (employeeUserId) => {
    navigate(`/edit/employeeUser/${employeeUserId}`);
  };

  const initialData = async () => {
    await getEmployeeUserData(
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
      false,
    );
  };

  // GET PROFILE DATA
  useEffect(() => {
    initialData();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={employeeUser_style.boxRootSx}>
        <Screenlayout
          title="Employee"
          className={`class ${className}`}
          backRequired
          backRoute={petroleumRoutes?.home}
          notshowFooter={true}
          buttonName={'Add'}
          buttonFnc={addEmployeeUser}
          buttonRequired={
            checkRolePermission(
              'superAdmin_admin_locationManager_branchManager',
              authTokenData?.roles,
            )
              ? true
              : false
          }
          masterchildStyle={
            loading === false &&
            loading !== null &&
            Array.isArray(employeeUserData) &&
            employeeUserData?.length === 0 && {
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
              height: '71.4vh',
              pt: 0,
            }
          }
        >
          <EmployeeUserCardList editClick={editClick} />
        </Screenlayout>
      </Box>
    </Box>
  );
}
