import { Input } from '@atoms/input';
import { Label } from '@atoms/label';
import { Box, Grid, Typography } from '@mui/material';
import { useCreditCustomer } from '@petroleum/store/creditCustomer';
import { useMaster } from '@petroleum/store/master';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import PropTypes from 'prop-types';
import { Dropdown, MobileInput } from '../../atoms';
import { DateRangePicker } from '../../atoms/datePicker';
import { creditCustomer_style } from './style';

export function AddEditCreditCustomerComponent(props) {
  const { className = '', isView = false, ...rest } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const { creditCustomerState, updateCreditCustomerData } = useCreditCustomer();

  const {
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
    error,
  } = creditCustomerState;

  const { getLocationMasterData, getBranchMasterData, masterState } =
    useMaster();
  const { companyMasterData, locationMasterData, branchMasterData } =
    masterState;

  // HANDLE CREDIT CUSTOMER DATA CAHNGE
  const handleChange = async (key, value, limit) => {
    if (limit) {
      if (value?.length > limit) {
        return;
      }
    }
    if (key === 'companyId') {
      await getLocationMasterData(value);
    } else if (key === 'locationId') {
      await getBranchMasterData(companyId, value);
    }
    updateCreditCustomerData(key, value);
  };

  return (
    <Box sx={creditCustomer_style.rootSx} className={`${className}`} {...rest}>
      <Grid container spacing={1.5}>
        {checkRolePermission('superAdmin', authTokenData?.roles) && (
          <Grid item xs={12}>
            <Label isRequired={isView ? false : true}>Choose Company</Label>
            <Dropdown
              selectOption={companyMasterData}
              datatestid="companyId"
              value={companyId}
              onChange={(value) => {
                handleChange('companyId', value?.target?.value);
              }}
              isError={!!error?.companyId}
              helperText={error?.companyId}
              disabled={isView}
            />
          </Grid>
        )}

        {checkRolePermission('superAdmin_admin', authTokenData?.roles) && (
          <Grid item xs={12}>
            <Label isRequired={isView ? false : true}>Choose Location</Label>
            <Dropdown
              selectOption={locationMasterData}
              datatestid="locationId"
              value={locationId}
              onChange={(value) => {
                handleChange('locationId', value?.target?.value);
              }}
              isError={!!error?.locationId}
              helperText={error?.locationId}
              disabled={isView}
            />
          </Grid>
        )}

        {checkRolePermission(
          'superAdmin_admin_locationManager',
          authTokenData?.roles,
        ) && (
          <Grid item xs={12}>
            <Label isRequired={isView ? false : true}>Choose Branch</Label>
            <Dropdown
              selectOption={branchMasterData}
              datatestid="branchId"
              value={branchId}
              onChange={(value) => {
                handleChange('branchId', value?.target?.value);
              }}
              isError={!!error?.branchId}
              helperText={error?.branchId}
              disabled={isView}
            />
          </Grid>
        )}

        <Grid item xs={12}>
          <Label htmlFor="name" isRequired>
            {'Name'}
          </Label>
          <Input
            id="name"
            textFieldStyle={creditCustomer_style.nameFieldSx}
            value={name}
            fullWidth
            onChange={(value) => {
              handleChange('name', value?.target?.value);
            }}
            isError={!!error?.name}
            helperText={error?.name}
          />
        </Grid>

        <Grid item xs={12}>
          <Label htmlFor="mobileNumber" isRequired={isView ? false : true}>
            Phone Number
          </Label>
          <MobileInput
            id="mobileNumber"
            mobileInputStyle={creditCustomer_style.inputFieldSx}
            value={{
              mobile_code: countryCode ? countryCode : '+91',
              mobile: mobileNumber ? mobileNumber : '',
            }}
            onChange={(value) => {
              handleChange('mobileNumber', value);
            }}
            // isReadonly={isView}
            // isReadonlyCC={isView}
            isError={error?.mobileNumber !== ''}
            helperText={error?.mobileNumber}
          />
        </Grid>
        <Grid item xs={12}>
          <Label htmlFor="emailId" isRequired={isView ? false : true}>
            Email
          </Label>
          <Input
            id="emailId"
            value={emailId}
            onChange={(e) => {
              handleChange('emailId', e.target.value, 50);
            }}
            isError={!!error?.emailId}
            errorMessage={error?.emailId}
            textFieldStyle={creditCustomer_style.inputFieldSx}
            // disabled={isView}
          />
        </Grid>

        <Grid item xs={12}>
          <Label htmlFor="creditLimit" isRequired={isView ? false : true}>
            Credit Limit
          </Label>
          <Input
            id="creditLimit"
            value={creditLimit}
            onChange={(e) => {
              handleChange('creditLimit', e.target.value, 7);
            }}
            isError={!!error?.creditLimit}
            errorMessage={error?.creditLimit}
            textFieldStyle={creditCustomer_style.inputFieldSx}
            // disabled={isView}
            type="number"
          />
        </Grid>

        <Grid item xs={12} sm={12} md={12}>
          <Label isRequired>Due Date</Label>
          <Box sx={creditCustomer_style.date}>
            <DateRangePicker
              dateFormat="dd-MM-yyyy"
              startDate={dueDate ? new Date(dueDate) : ''}
              onChange={(value) => handleChange('dueDate', value)}
              minDate={new Date()}
              showYearDropdown
              showMonthDropdown
            />
            {!!error?.dueDate && (
              <Typography sx={{ mt: 0.5 }} variant="caption" color="error">
                {error?.dueDate}
              </Typography>
            )}
          </Box>
        </Grid>

        <Grid item xs={12} pb={1}>
          <Label htmlFor="address">Address</Label>
          <Input
            id="address"
            multiline
            value={address}
            onChange={(e) => {
              handleChange('address', e.target.value, 50);
            }}
            textFieldStyle={creditCustomer_style.inputFieldSx}
          />
        </Grid>
      </Grid>
    </Box>
  );
}

AddEditCreditCustomerComponent.propTypes = {
  className: PropTypes.node,
  sx: PropTypes.object,
};
