import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useBranchManagerUser } from '@petroleum/store/branchManagerUser';
import { BranchManagerUserCardList } from '@petroleum/ui/components/branchManagerUserCardList';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { branchManagerUser_style } from './style';

export default function BranchManagerUser(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const { loading, branchManagerUserState, getBranchManagerUserData } =
    useBranchManagerUser();
  const { branchManagerUserData } = branchManagerUserState;

  const addBranchManagerUser = async () => {
    navigate(petroleumRoutes?.addBranchManagerUser);
  };

  // EDIT BRANCH MANAGER USER FUNCTION
  const editClick = (branchManagerUserId) => {
    navigate(`/edit/branchManagerUser/${branchManagerUserId}`);
  };

  const initialData = async () => {
    await getBranchManagerUserData(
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
      <Box sx={branchManagerUser_style.boxRootSx}>
        <Screenlayout
          title="Branch Manager"
          className={`class ${className}`}
          backRequired
          backRoute={petroleumRoutes?.home}
          notshowFooter={true}
          buttonName={'Add'}
          buttonFnc={addBranchManagerUser}
          buttonRequired={
            checkRolePermission(
              'superAdmin_admin_locationManager',
              authTokenData?.roles,
            )
              ? true
              : false
          }
          masterchildStyle={
            loading === false &&
            loading !== null &&
            Array.isArray(branchManagerUserData) &&
            branchManagerUserData?.length === 0 && {
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
              height: '71.4vh',
              pt: 0,
            }
          }
        >
          <BranchManagerUserCardList editClick={editClick} />
        </Screenlayout>
      </Box>
    </Box>
  );
}
