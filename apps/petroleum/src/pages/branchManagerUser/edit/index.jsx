import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useBranchManagerUser } from '@petroleum/store/branchManagerUser';
import { useMaster } from '@petroleum/store/master';
import { Button } from '@petroleum/ui/atoms';
import { BranchManagerUserComponent } from '@petroleum/ui/components/addEditBranchManagerUser';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { add_edit_branchManagerUser_style } from './style';

export default function AddEditBranchManagerUser(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  // GET BRANCH MANAGER USER ID FROM PARAMS
  const { branch_manager_user_id } = useParams();

  const {
    branchManagerUserState,
    loading,
    clearEditBranchManagerUserData,
    isIamValidToSave,
    upsertBranchManagerUser,
    getBranchManagerUserDataById,
  } = useBranchManagerUser();

  const {
    branchManagerUserId,
    name,
    gender,
    age,
    address,
    countryCode,
    mobileNumber,
    emailId,
    companyId,
    locationId,
    branchId,
  } = branchManagerUserState;

  const {
    getCompanyMasterData,
    getLocationMasterData,
    getBranchMasterData,
    masterState,
  } = useMaster();
  const { companyMasterData, locationMasterData, branchMasterData } =
    masterState;

  // CANCEL BRANCH MANAGER USER UPSERT
  const backToBranchManagerUser = () => {
    clearEditBranchManagerUserData();
    navigate(petroleumRoutes?.branchManagerUser);
  };

  // BRANCH MANAGER USER UPSERT
  const onUpsertBranchManagerUser = async () => {
    const result = isIamValidToSave(authTokenData?.roles);
    if (result) {
      const payloadData = {
        id: branchManagerUserId ?? '',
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
        locationId: checkRolePermission(
          'superAdmin_admin',
          authTokenData?.roles,
        )
          ? locationId
          : authTokenData?.locationId,
        branchId: checkRolePermission(
          'superAdmin_admin_locationManager',
          authTokenData?.roles,
        )
          ? branchId
          : authTokenData?.branchId,
      };
      const resCode = await upsertBranchManagerUser(payloadData);
      if (resCode === 200) {
        clearEditBranchManagerUserData();
        navigate(petroleumRoutes?.branchManagerUser);
      }
    }
  };

  const initialData = async () => {
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      await getCompanyMasterData();
    } else if (checkRolePermission('admin', authTokenData?.roles)) {
      await getLocationMasterData(authTokenData?.companyId);
    } else if (checkRolePermission('locationManager', authTokenData?.roles)) {
      await getBranchMasterData(
        authTokenData?.companyId,
        authTokenData?.locationId,
      );
    }
  };

  const getInitialData = async () => {
    await getBranchManagerUserDataById(branch_manager_user_id);
  };

  // GET BRANCH MANAGER USER DATA
  useEffect(() => {
    if (branch_manager_user_id && branch_manager_user_id?.length > 0) {
      getInitialData();
    } else {
      initialData();
    }
  }, []);

  return (
    <Box
      sx={add_edit_branchManagerUser_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={add_edit_branchManagerUser_style.boxRootSx}>
        <Screenlayout
          title={
            branch_manager_user_id
              ? 'Edit Branch Manager'
              : 'Add Branch Manager'
          }
          footer={
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                onClick={() => backToBranchManagerUser()}
                buttonStyle={add_edit_branchManagerUser_style.buttonSx}
                disabled={loading === true ? true : false}
              >
                {'Cancel'}
              </Button>

              <Button
                buttonStyle={add_edit_branchManagerUser_style.applyBtnSx}
                onClick={() => onUpsertBranchManagerUser()}
                loading={loading}
              >
                {branch_manager_user_id ? 'Update' : 'Save'}
              </Button>
            </Box>
          }
        >
          <BranchManagerUserComponent
            companyMasterData={companyMasterData}
            locationMasterData={locationMasterData}
            branchMasterData={branchMasterData}
            isView={branch_manager_user_id ? true : false}
          />
        </Screenlayout>
      </Box>
    </Box>
  );
}
