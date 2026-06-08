import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useAdminUser } from '@petroleum/store/adminUser';
import { useMaster } from '@petroleum/store/master';
import { Button } from '@petroleum/ui/atoms';
import { AdminUserComponent } from '@petroleum/ui/components/addEditAdminUser';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt
} from '@petroleum/utils';
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { add_edit_adminUser_style } from './style';

export default function AddEditAdminUser(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  // GET ADMIN USER ID FROM PARAMS
  const { admin_user_id } = useParams();

  const {
    upsertLoading,
    clearEditAdminUserData,
    isIamValidToSave,
    upsertAdminUser,
    getAdminUserDataById,
    adminUserState,
  } = useAdminUser();

  const {
    adminUserId,
    name,
    gender,
    age,
    address,
    countryCode,
    mobileNumber,
    emailId,
    companyId,
  } = adminUserState;

  const { getCompanyMasterData, masterState } = useMaster();
  const { companyMasterData } = masterState;

  // CANCEL ADMIN USER UPSERT
  const backToAdminUser = () => {
    clearEditAdminUserData();
    navigate(petroleumRoutes?.adminUser);
  };

  // ADMIN USER UPSERT
  const onUpsertAdminUser = async () => {
    const result = isIamValidToSave(authTokenData?.roles);
    if (result) {
      const payload = {
        id: adminUserId ?? '',
        name: name ?? '',
        gender: gender ?? null,
        age: age ?? null,
        address: address ?? '',
        countryCode: countryCode ?? '+91',
        mobileNumber: mobileNumber ?? '',
        emailId: emailId ?? '',
        companyId: checkRolePermission('superAdmin', authTokenData?.roles)
          ? companyId
          : checkRolePermission('admin', authTokenData?.roles)
            ? authTokenData?.companyId
            : '',
      };

      const resCode = await upsertAdminUser(payload);
      if (resCode === 200) {
        clearEditAdminUserData();
        navigate(petroleumRoutes?.adminUser);
      }
    }
  };

  const getInitialData = async () => {
    await getAdminUserDataById(admin_user_id);
  };

  // GET ADMIN USER DATA
  useEffect(() => {
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      getCompanyMasterData();
    }
    if (admin_user_id && admin_user_id?.length > 0) {
      getInitialData();
    }
  }, []);

  return (
    <Box
      sx={add_edit_adminUser_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={add_edit_adminUser_style.boxRootSx}>
        <Screenlayout
          title={admin_user_id ? 'Edit Admin User' : 'Add Admin User'}
          footer={
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                onClick={() => backToAdminUser()}
                buttonStyle={add_edit_adminUser_style.buttonSx}
                disabled={upsertLoading}
              >
                {'Cancel'}
              </Button>

              <Button
                buttonStyle={add_edit_adminUser_style.applyBtnSx}
                onClick={() => onUpsertAdminUser()}
                loading={upsertLoading}
              >
                {admin_user_id ? 'Update' : 'Save'}
              </Button>
            </Box>
          }
        >
          <AdminUserComponent
            companyMasterData={companyMasterData}
            isView={admin_user_id ? true : false}
          />
        </Screenlayout>
      </Box>
    </Box>
  );
}
