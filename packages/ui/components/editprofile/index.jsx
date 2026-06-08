import { Input } from '@atoms/input';
import { Label } from '@atoms/label';
import { Box, Grid, Typography } from '@mui/material';
import { useProfile } from '@petroleum/store';
import PropTypes from 'prop-types';
import { CustomRadio, MobileInput } from '../../atoms';
import { editProfile_style } from './style';

export function EditProfileComponent(props) {
  const { className = '', bloodGroupData, ...rest } = props;

  const { profileState, updateUserProfileEditData } = useProfile();

  const { countryCode, mobileNumber, editProfileData, error } = profileState;

  const handleChange = (key, value, limit) => {
    if (limit) {
      if (value.length > limit) {
        return;
      }
    }
    // HANDLE PROFILE DATA CAHNGE
    updateUserProfileEditData(key, value);
  };

  return (
    <Box sx={editProfile_style.rootSx} className={`${className}`} {...rest}>
      <Grid container spacing={1.5}>
        <Grid item xs={12}>
          <Label htmlFor="name" isRequired>
            {'Name'}
          </Label>
          <Input
            id="name"
            textFieldStyle={editProfile_style.nameFieldSx}
            onChange={(e) => {
              handleChange('name', e.target.value, 50);
            }}
            isError={!!error?.name}
            errorMessage={error?.name}
            value={editProfileData?.name}
            fullWidth
          />
        </Grid>

        {/* {companyName?.length > 0 && (
          <Grid item xs={12}>
            <Label htmlFor="companyName">{'Company Name'}</Label>
            <Input
              id="companyName"
              textFieldStyle={editProfile_style.nameFieldSx}
              value={companyName}
              fullWidth
              isReadOnly
            />
          </Grid>
        )}

        {locationName?.length > 0 && (
          <Grid item xs={12}>
            <Label htmlFor="locationName">{'Location Name'}</Label>
            <Input
              id="locationName"
              textFieldStyle={editProfile_style.nameFieldSx}
              value={locationName}
              fullWidth
              isReadOnly
            />
          </Grid>
        )}

        {branchName?.length > 0 && (
          <Grid item xs={12}>
            <Label htmlFor="branchName">{'Branch Name'}</Label>
            <Input
              id="branchName"
              textFieldStyle={editProfile_style.nameFieldSx}
              value={branchName}
              fullWidth
              isReadOnly
            />
          </Grid>
        )} */}

        <Grid item xs={12}>
          <Label htmlFor="gender" isRequired>
            {'Choose Gender'}
          </Label>
          <CustomRadio
            id="gender"
            value={editProfileData?.genderId}
            onChange={(value) => {
              handleChange('genderId', value);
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
            value={editProfileData?.age}
            onChange={(e) => {
              handleChange('age', e.target.value, 3);
            }}
            inputProps={{ min: 1 }}
            isError={!!error?.age}
            errorMessage={error?.age}
            textFieldStyle={editProfile_style.inputFieldSx}
            endAdornment={
              <Typography sx={editProfile_style.endAdornmentTextSx}>
                Yrs
              </Typography>
            }
          />
        </Grid>
        <Grid item xs={12}>
          <Label htmlFor="mobileNumber">Phone Number</Label>
          <MobileInput
            id="mobileNumber"
            mobileInputStyle={editProfile_style.inputFieldSx}
            value={{
              mobile_code: countryCode ? countryCode : '+91',
              mobile: mobileNumber ? mobileNumber : '',
            }}
            isReadonly
            isReadonlyCC
          />
        </Grid>
        <Grid item xs={12}>
          <Label htmlFor="email" isRequired>
            Email
          </Label>
          <Input
            id="email"
            value={editProfileData?.emailId}
            onChange={(e) => {
              handleChange('emailId', e.target.value, 50);
            }}
            isError={!!error?.emailId}
            errorMessage={error?.emailId}
            textFieldStyle={editProfile_style.inputFieldSx}
          />
        </Grid>

        <Grid item xs={12} pb={1}>
          <Label htmlFor="address">Address</Label>
          <Input
            id="address"
            multiline
            value={editProfileData?.address}
            onChange={(e) => {
              handleChange('address', e.target.value, 50);
            }}
            textFieldStyle={editProfile_style.inputFieldSx}
          />
        </Grid>
      </Grid>
    </Box>
  );
}

EditProfileComponent.propTypes = {
  className: PropTypes.node,
  sx: PropTypes.object,
};
