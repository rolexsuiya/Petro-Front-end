import { Input } from '@atoms/input';
import { Label } from '@atoms/label';
import { Box, Grid, Typography } from '@mui/material';
import { useAdminUser } from '@petroleum/store/adminUser';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import PropTypes from 'prop-types';
import { CustomRadio, Dropdown, MobileInput } from '../../atoms';
import { adminUser_style } from './style';

export function AdminUserComponent(props) {
  const {
    className = '',
    bloodGroupData,
    companyMasterData = [],
    isView = false,
    ...rest
  } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const { adminUserState, updateAdminUserData } = useAdminUser();

  const {
    name,
    gender,
    age,
    address,
    countryCode,
    mobileNumber,
    emailId,
    companyId,
    error,
  } = adminUserState;

  // HANDLE ADMIN USER DATA CAHNGE
  const handleChange = (key, value, limit) => {
    if (limit) {
      if (value?.length > limit) {
        return;
      }
    }
    updateAdminUserData(key, value);
  };

  return (
    <Box sx={adminUser_style.rootSx} className={`${className}`} {...rest}>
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

        <Grid item xs={12}>
          <Label htmlFor="name" isRequired>
            {'Name'}
          </Label>
          <Input
            id="name"
            textFieldStyle={adminUser_style.nameFieldSx}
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
            textFieldStyle={adminUser_style.inputFieldSx}
            endAdornment={
              <Typography sx={adminUser_style.endAdornmentTextSx}>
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
            mobileInputStyle={adminUser_style.inputFieldSx}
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
            textFieldStyle={adminUser_style.inputFieldSx}
            disabled={isView}
          />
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
            textFieldStyle={adminUser_style.inputFieldSx}
          />
        </Grid>
      </Grid>
    </Box>
  );
}

AdminUserComponent.propTypes = {
  className: PropTypes.node,
  sx: PropTypes.object,
};
