import { Input } from '@atoms/input';
import { Label } from '@atoms/label';
import { Box, Grid, Typography } from '@mui/material';
import { useBranchManagerUser } from '@petroleum/store/branchManagerUser';
import { useMaster } from '@petroleum/store/master';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import PropTypes from 'prop-types';
import { CustomRadio, Dropdown, MobileInput } from '../../atoms';
import { branchManagerUser_style } from './style';

export function BranchManagerUserComponent(props) {
  const {
    className = '',
    bloodGroupData,
    companyMasterData = [],
    locationMasterData = [],
    branchMasterData = [],
    isView = false,
    ...rest
  } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const { branchManagerUserState, updateBranchManagerUserData } =
    useBranchManagerUser();

  const {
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
    error,
  } = branchManagerUserState;

  const { getLocationMasterData, getBranchMasterData } = useMaster();

  // HANDLE BRANCH MANAGER USER DATA CAHNGE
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
    updateBranchManagerUserData(key, value);
  };
  return (
    <Box
      sx={branchManagerUser_style.rootSx}
      className={`${className}`}
      {...rest}
    >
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
              // disabled={isView}
            />
          </Grid>
        )}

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
            // disabled={isView}
          />
        </Grid>

        <Grid item xs={12}>
          <Label htmlFor="name" isRequired>
            {'Name'}
          </Label>
          <Input
            id="name"
            textFieldStyle={branchManagerUser_style.nameFieldSx}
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
          <Label htmlFor="gender" isRequired>
            {'Choose Gender'}
          </Label>
          <CustomRadio
            id="gender"
            value={gender}
            onChange={(value) => {
              handleChange('gender', value);
            }}
            isError={!!error?.gender}
            errorMessage={error?.gender}
            avataractiveStyle={{ border: '1px solid' }}
            avatarinactiveStyle={{ border: '1px solid' }}
          />
        </Grid>
        <Grid item xs={12}>
          <Label htmlFor="age" isRequired>
            Age
          </Label>
          <Input
            id="age"
            value={age}
            onChange={(e) => {
              handleChange('age', e.target.value, 3);
            }}
            inputProps={{ min: 1 }}
            isError={!!error?.age}
            errorMessage={error?.age}
            type="number"
            textFieldStyle={branchManagerUser_style.inputFieldSx}
            endAdornment={
              <Typography sx={branchManagerUser_style.endAdornmentTextSx}>
                Yrs
              </Typography>
            }
          />
        </Grid>
        <Grid item xs={12}>
          <Label htmlFor="mobileNumber" isRequired={isView ? false : true}>
            Phone Number
          </Label>
          <MobileInput
            id="mobileNumber"
            mobileInputStyle={branchManagerUser_style.inputFieldSx}
            value={{
              mobile_code: countryCode ? countryCode : '+91',
              mobile: mobileNumber ? mobileNumber : '',
            }}
            onChange={(value) => {
              handleChange('mobileNumber', value);
            }}
            isReadonly={isView}
            isReadonlyCC={isView}
            isError={error?.mobileNumber !== ''}
            helperText={error?.mobileNumber}
          />
        </Grid>
        <Grid item xs={12}>
          <Label htmlFor="email" isRequired={isView ? false : true}>
            Email
          </Label>
          <Input
            id="email"
            value={emailId}
            onChange={(e) => {
              handleChange('emailId', e.target.value, 50);
            }}
            isError={!!error?.emailId}
            errorMessage={error?.emailId}
            textFieldStyle={branchManagerUser_style.inputFieldSx}
            disabled={isView}
          />
        </Grid>

        <Grid item xs={12}>
          <Label htmlFor="address">Address</Label>
          <Input
            id="address"
            multiline
            value={address}
            onChange={(e) => {
              handleChange('address', e.target.value, 50);
            }}
            textFieldStyle={branchManagerUser_style.inputFieldSx}
          />
        </Grid>
      </Grid>
    </Box>
  );
}

BranchManagerUserComponent.propTypes = {
  className: PropTypes.node,
  sx: PropTypes.object,
};
