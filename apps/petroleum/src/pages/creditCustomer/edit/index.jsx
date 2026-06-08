import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useCreditCustomer } from '@petroleum/store/creditCustomer';
import { useMaster } from '@petroleum/store/master';
import { Button } from '@petroleum/ui/atoms';
import { AddEditCreditCustomerComponent } from '@petroleum/ui/components/addEditCreditCustomer';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { add_view_credit_customer_style } from './style';

export default function AddEditCreditCustomer(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  // GET CREDIT CUSTOMER ID FROM PARAMS
  const { credit_customer_id } = useParams();

  const {
    submitLoading,
    clearCreditCustomerData,
    isIamValidToSave,
    upsertCreditCustomer,
    getCreditCustomerDataById,
    creditCustomerState,
  } = useCreditCustomer();

  const {
    creditCustomerId,
    name,
    countryCode,
    mobileNumber,
    emailId,
    address,
    creditLimit,
    dueDate,
    companyId,
    locationId,
    branchId,
  } = creditCustomerState;

  const { getCompanyMasterData, getLocationMasterData, getBranchMasterData } =
    useMaster();

  // CANCEL CREDIT CUSTOMER UPSERT
  const backToFnc = () => {
    navigate(-1);
  };

  const buttonFnc = () => {
    clearCreditCustomerData();
  };

  const cancelFnc = () => {
    navigate(petroleumRoutes?.creditCustomer);
  };

  // CREDIT CUSTOMER UPSERT
  const onUpsertCreditCustomer = async () => {
    const result = isIamValidToSave(authTokenData?.roles);
    if (result) {
      const payloadData = {
        id: creditCustomerId ?? '',
        name: name ?? '',
        countryCode: countryCode ?? '+91',
        mobileNumber: mobileNumber ?? '',
        emailId: emailId ?? '',
        address: address ?? '',
        creditLimit: creditLimit ?? null,
        dueDate: dueDate ?? null,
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

      const resCode = await upsertCreditCustomer(payloadData);
      if (resCode === 200) {
        cancelFnc();
      }
    }
  };

  const getInitialData = async () => {
    await getCreditCustomerDataById(credit_customer_id);
  };

  const initialCall = async () => {
    await clearCreditCustomerData();
    if (credit_customer_id && credit_customer_id?.length > 0) {
      await getInitialData();
    }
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

  // GET CREDIT CUSTOMER DATA
  useEffect(() => {
    initialCall();
  }, []);

  return (
    <Box
      sx={add_view_credit_customer_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={add_view_credit_customer_style.boxRootSx}>
        <Screenlayout
          title={
            credit_customer_id ? 'Edit Credit Customer' : 'Add Credit Customer'
          }
          // backRequired
          backRouteFnc={backToFnc}
          icon={'clear'}
          buttonName={'Clear'}
          buttonFnc={buttonFnc}
          buttonRequired={!credit_customer_id ? true : false}
          footer={
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                buttonStyle={add_view_credit_customer_style.cancelBtnSx}
                onClick={() => cancelFnc()}
                disabled={submitLoading === true ? true : false}
              >
                Cancel
              </Button>
              <Button
                buttonStyle={add_view_credit_customer_style.applyBtnSx}
                onClick={() => onUpsertCreditCustomer()}
                loading={submitLoading}
              >
                {credit_customer_id ? 'Update' : 'Save'}
              </Button>
            </Box>
          }
        >
          <AddEditCreditCustomerComponent
            isView={credit_customer_id ? true : false}
          />
        </Screenlayout>
      </Box>
    </Box>
  );
}
