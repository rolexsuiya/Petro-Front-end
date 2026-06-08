import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useAdminUser } from '@petroleum/store/adminUser';
import { AdminUserCardList } from '@petroleum/ui/components/adminUserCardList';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminUser_style } from './style';

export default function AdminUser(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const { loading, adminUserState, getAdminUserData } = useAdminUser();
  const { adminUserData } = adminUserState;

  const addAdminUser = async () => {
    navigate(petroleumRoutes?.addAdminUser);
  };

  // EDIT ADMIN USER FUNCTION
  const editClick = (adminUserId) => {
    navigate(`/edit/adminUser/${adminUserId}`);
  };

  const initialData = async () => {
    await getAdminUserData(0, 10, '', authTokenData?.companyId ?? '', false);
  };

  // GET PROFILE DATA
  useEffect(() => {
    initialData();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={adminUser_style.boxRootSx}>
        <Screenlayout
          title="Admin User"
          className={`class ${className}`}
          backRequired
          backRoute={petroleumRoutes?.home}
          notshowFooter={true}
          buttonName={'Add'}
          buttonFnc={addAdminUser}
          buttonRequired={
            checkRolePermission('superAdmin', authTokenData?.roles)
              ? true
              : false
          }
          masterchildStyle={
            loading === false &&
            loading !== null &&
            Array.isArray(adminUserData) &&
            adminUserData?.length === 0 && {
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
              height: '71.4vh',
              pt: 0,
            }
          }
        >
          <AdminUserCardList editClick={editClick} />
        </Screenlayout>
      </Box>
    </Box>
  );
}
