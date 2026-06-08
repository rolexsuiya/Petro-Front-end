import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useLocationManagerUser } from '@petroleum/store/locationManagerUser';
import { useMaster } from '@petroleum/store/master';
import { Button } from '@petroleum/ui/atoms';
import { LocationManagerUserComponent } from '@petroleum/ui/components/addEditLocationManagerUser';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { add_edit_locationManagerUser_style } from './style';

export default function AddEditLocationManagerUser(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  // GET LOCATION MANAGER USER ID FROM PARAMS
  const { location_manager_user_id } = useParams();

  const {
    upsertLoading,
    locationManagerUserState,
    clearEditLocationManagerUserData,
    isIamValidToSave,
    upsertLocationManagerUser,
    getLocationManagerUserDataById,
  } = useLocationManagerUser();
  const {
    locationManagerUserId,
    name,
    gender,
    age,
    address,
    countryCode,
    mobileNumber,
    emailId,
    companyId,
    locationId,
  } = locationManagerUserState;

  const { getCompanyMasterData, getLocationMasterData, masterState } =
    useMaster();
  const { companyMasterData, locationMasterData } = masterState;

  // CANCEL LOCATION MANAGER USER UPSERT
  const backToLocationManagerUser = () => {
    clearEditLocationManagerUserData();
    navigate(petroleumRoutes?.locationManagerUser);
  };

  // LOCATION MANAGER USER UPSERT
  const onUpsertLocationManagerUser = async () => {
    const result = isIamValidToSave(authTokenData?.roles);
    if (result) {
      const payloadData = {
        id: locationManagerUserId ?? '',
        name: name ?? '',
        gender: gender ?? null,
        age: age ?? null,
        address: address ?? '',
        countryCode: countryCode ?? '+91',
        mobileNumber: mobileNumber ?? '',
        emailId: emailId ?? '',
        companyId: checkRolePermission('superAdmin', authTokenData?.roles)
          ? companyId
          : authTokenData?.companyId,
        locationId: locationId ?? '',
      };
      const resCode = await upsertLocationManagerUser(payloadData);
      if (resCode === 200) {
        clearEditLocationManagerUserData();
        navigate(petroleumRoutes?.locationManagerUser);
      }
    }
  };

  const initialData = async () => {
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      await getCompanyMasterData();
    } else {
      await getLocationMasterData(authTokenData?.companyId);
    }
  };

  const getInitialData = async () => {
    await getLocationManagerUserDataById(location_manager_user_id);
  };

  // GET LOCATION MANAGER USER DATA
  useEffect(() => {
    initialData();
    if (location_manager_user_id && location_manager_user_id?.length > 0) {
      getInitialData();
    }
  }, []);

  return (
    <Box
      sx={add_edit_locationManagerUser_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={add_edit_locationManagerUser_style.boxRootSx}>
        <Screenlayout
          title={
            location_manager_user_id
              ? 'Edit Location Manager'
              : 'Add Location Manager'
          }
          footer={
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                onClick={() => backToLocationManagerUser()}
                buttonStyle={add_edit_locationManagerUser_style.buttonSx}
                disabled={upsertLoading === true ? true : false}
              >
                {'Cancel'}
              </Button>

              <Button
                buttonStyle={add_edit_locationManagerUser_style.applyBtnSx}
                onClick={() => onUpsertLocationManagerUser()}
                loading={upsertLoading}
              >
                {location_manager_user_id ? 'Update' : 'Save'}
              </Button>
            </Box>
          }
        >
          <LocationManagerUserComponent
            companyMasterData={companyMasterData}
            locationMasterData={locationMasterData}
            isView={location_manager_user_id ? true : false}
          />
        </Screenlayout>
      </Box>
    </Box>
  );
}
