import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useEmployeeUser } from '@petroleum/store/employeeUser';
import { useMaster } from '@petroleum/store/master';
import { Button } from '@petroleum/ui/atoms';
import { EmployeeUserComponent } from '@petroleum/ui/components/addEditEmployeeUser';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { add_edit_employeeUser_style } from './style';

export default function AddEditEmployeeUser(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  // GET EMPLOYEE USER ID FROM PARAMS
  const { employee_user_id } = useParams();

  const {
    employeeUserState,
    loading,
    clearEditEmployeeUserData,
    isIamValidToSave,
    upsertEmployeeUser,
    getEmployeeUserDataById,
  } = useEmployeeUser();

  const {
    employeeUserId,
    name,
    gender,
    age,
    address,
    countryCode,
    mobileNumber,
    emailId,
    roleId,
    companyId,
    locationId,
    branchId,
  } = employeeUserState;

  const {
    getCompanyMasterData,
    getLocationMasterData,
    getBranchMasterData,
    getEmployeeUserRoleMasterData,
    masterState,
  } = useMaster();

  const { employeeUserRoleMasterData } = masterState;

  // CANCEL EMPLOYEE USER UPSERT
  const backToEmployeeUser = () => {
    clearEditEmployeeUserData();
    navigate(petroleumRoutes?.employeeUser);
  };

  // EMPLOYEE USER UPSERT
  const onUpsertEmployeeUser = async () => {
    const result = isIamValidToSave(authTokenData?.roles);
    if (result) {
      const payloadData = {
        id: employeeUserId ?? '',
        name: name ?? '',
        gender: gender ?? null,
        age: age ?? null,
        address: address ?? '',
        countryCode: countryCode ?? '+91',
        mobileNumber: mobileNumber ?? '',
        emailId: emailId ?? '',
        roleId: roleId ?? [],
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

      const resCode = await upsertEmployeeUser(payloadData);
      if (resCode === 200) {
        clearEditEmployeeUserData();
        navigate(petroleumRoutes?.employeeUser);
      }
    }
  };

  const getInitialData = async () => {
    await getEmployeeUserRoleMasterData();
    if (employee_user_id && employee_user_id?.length > 0) {
      await getEmployeeUserDataById(employee_user_id);
      if (checkRolePermission('superAdmin', authTokenData?.roles)) {
        await getCompanyMasterData();
      }
    } else {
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
    }
  };

  // GET EMPLOYEE USER DATA
  useEffect(() => {
    getInitialData();
  }, []);

  return (
    <Box
      sx={add_edit_employeeUser_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={add_edit_employeeUser_style.boxRootSx}>
        <Screenlayout
          title={employee_user_id ? 'Edit Employee' : 'Add Employee'}
          footer={
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                onClick={() => backToEmployeeUser()}
                buttonStyle={add_edit_employeeUser_style.buttonSx}
                disabled={loading === true ? true : false}
              >
                {'Cancel'}
              </Button>

              <Button
                buttonStyle={add_edit_employeeUser_style.applyBtnSx}
                onClick={() => onUpsertEmployeeUser()}
                loading={loading}
              >
                {employee_user_id ? 'Update' : 'Save'}
              </Button>
            </Box>
          }
        >
          <EmployeeUserComponent
            employeeUserRoleData={employeeUserRoleMasterData}
            isView={employee_user_id ? true : false}
          />
        </Screenlayout>
      </Box>
    </Box>
  );
}
