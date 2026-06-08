import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useProfile } from '@petroleum/store';
import { Button } from '@petroleum/ui/atoms';
import { EditProfileComponent } from '@petroleum/ui/components';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { editProfile_style } from './style';

export default function EditProfile(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();
  const {
    profileState,
    getProfileData,
    setUserProfileEditData,
    upsertProfile,
    clearEditProfileData,
    isIamValidToSave,
    profileUpdateLoading,
  } = useProfile();

  const { name } = profileState;

  const profileView = () => {
    clearEditProfileData();
    navigate(petroleumRoutes?.profileView);
  };

  const handleSave = async () => {
    const result = isIamValidToSave();

    if (result) {
      const resCode = await upsertProfile();

      if (resCode === 200) {
        await getProfileData();
        navigate(petroleumRoutes?.profileView);
      }
    }
  };

  // GET PROFILE DATA
  const initialAPICall = async () => {
    if (!name) {
      const resCode = await getProfileData();
      if (resCode === 200) {
        await setUserProfileEditData();
      }
    }
  };

  useEffect(() => {
    initialAPICall();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={editProfile_style.boxRootSx}>
        <Screenlayout
          title="Edit Profile"
          footer={
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                onClick={() => profileView()}
                buttonStyle={editProfile_style.buttonSx}
                disabled={profileUpdateLoading === true ? true : false}
              >
                Cancel
              </Button>
              <Button
                onClick={() => handleSave()}
                loading={profileUpdateLoading}
              >
                Update
              </Button>
            </Box>
          }
        >
          <EditProfileComponent />
        </Screenlayout>
      </Box>
    </Box>
  );
}
