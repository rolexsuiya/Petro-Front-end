import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useLocationManagerUser } from '@petroleum/store/locationManagerUser';
import { LocationManagerUserCardList } from '@petroleum/ui/components/locationManagerUserCardList';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { locationManagerUser_style } from './style';

export default function LocationManagerUser(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const { loading, locationManagerUserState, getLocationManagerUserData } =
    useLocationManagerUser();
  const { locationManagerUserData } = locationManagerUserState;

  const addLocationManagerUser = async () => {
    navigate(petroleumRoutes?.addLocationManagerUser);
  };

  // EDIT LOCATION MANAGER USER FUNCTION
  const editClick = (locationManagerUserId) => {
    navigate(`/edit/locationManagerUser/${locationManagerUserId}`);
  };

  const initialData = async () => {
    await getLocationManagerUserData(
      0,
      10,
      '',
      checkRolePermission('superAdmin', authTokenData?.roles)
        ? ''
        : (authTokenData?.companyId ?? ''),
      checkRolePermission('superAdmin_admin', authTokenData?.roles)
        ? ''
        : (authTokenData?.locationId ?? ''),
      false,
    );
  };

  // GET PROFILE DATA
  useEffect(() => {
    initialData();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={locationManagerUser_style.boxRootSx}>
        <Screenlayout
          title="Location Manager"
          className={`class ${className}`}
          backRequired
          backRoute={petroleumRoutes?.home}
          notshowFooter={true}
          buttonName={'Add'}
          buttonFnc={addLocationManagerUser}
          buttonRequired={
            checkRolePermission('superAdmin_admin', authTokenData?.roles)
              ? true
              : false
          }
          masterchildStyle={
            loading === false &&
            loading !== null &&
            Array.isArray(locationManagerUserData) &&
            locationManagerUserData?.length === 0 && {
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
              height: '71.4vh',
              pt: 0,
            }
          }
        >
          <LocationManagerUserCardList editClick={editClick} />
        </Screenlayout>
      </Box>
    </Box>
  );
}
