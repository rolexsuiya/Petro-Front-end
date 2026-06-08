import {
  Avatar,
  Badge,
  Box,
  Container,
  Grid,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useProfile } from '@petroleum/store/profile';
import { Button, LogoutConfirmIcon, LogoutIcon } from '@petroleum/ui/atoms';
import { Drawer } from '@petroleum/ui/atoms/drawer';
import {
  CameraIcon,
  EditIcon,
  MobileIcon,
  RoleIcon,
  TrashIcon,
  TrashWithBorder,
} from '@petroleum/ui/atoms/icons/iconSet4';
import { Layout } from '@petroleum/ui/components';
import { localStorageKeys, parseJwt, roleConstruct } from '@petroleum/utils';
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { profileView_style } from './style';

export default function ProfileView(props) {
  const { className = '', ...rest } = props;

  const navigate = useNavigate();

  const {
    profileState,
    getProfileData,
    setUserProfileEditData,
    profilePictureUpsert,
    deleteProfileImage,
    updateUserProfileData,
    profileUpdateLoading,
    loading,
  } = useProfile();

  const { profilePicture, name, countryCode, mobileNumber, roleName } =
    profileState;

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [trashDrawerOpen, setTrashDrawerOpen] = useState(false);

  const checkUpoadFile = (value) => {
    let valid = false;
    if (Math.round(value / 1024) < 1024) {
      valid = true;
    }
    return valid;
  };

  const handleProfilePicUpload = async (e) => {
    const isValid = checkUpoadFile(e?.target?.files[0]?.size, e);
    if (isValid) {
      const res = await profilePictureUpsert(e);
      if (res?.status?.code === 200) {
        // UPDATE PROFILE PICTURE
        updateUserProfileData('profilePicture', res?.data?.profilePic);
        return toast.success(
          res?.status?.message ?? 'User Profile Picture Updated Successfully',
        );
      }
    } else {
      return toast.error('File Size is Too Large it must be less than 1MB');
    }
    return toast.error('Something went wrong please try again!');
  };

  // Profile Picture Deleted
  const removeProfilePic = async () => {
    const authToken = localStorage.getItem(localStorageKeys.authToken);
    const data = parseJwt(authToken);
    const response = await deleteProfileImage(data?.userProfileId);

    if (response?.data?.status?.code === 200) {
      toast.success(response?.data?.status?.message ?? '');
      setTrashDrawerOpen(false);
    } else {
      return toast.error(
        response?.data?.status?.message ??
          'Something went wrong please try again!',
      );
    }
  };

  const handleEdit = async () => {
    await setUserProfileEditData();
    navigate(petroleumRoutes?.editProfile);
  };

  // TO OPEN LOGOUT DRAWER
  const handleDrawerOpen = () => {
    setDrawerOpen(true);
  };

  // LOGOUT FUNCTION
  const logout = () => {
    setDrawerOpen(false);
    toast.success('Signed Out Successfully');
    localStorage.clear();
    // navigate(petroleumRoutes?.login);
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  // GET PROFILE DATA
  const initialAPICall = async () => {
    if (!name) {
      await getProfileData();
    }
  };

  useEffect(() => {
    initialAPICall();
  }, []);

  return (
    <Layout appBarRequired={false} className={`${className}`}>
      <Box sx={profileView_style.profileContainer}>
        <Box sx={profileView_style.headerSection}></Box>

        <Container maxWidth="sm" sx={{ px: 2 }}>
          <Box sx={profileView_style.profileCard}>
            <Stack spacing={1.5} alignItems="center">
              <Grid container display="flex" justifyContent="center">
                <Grid item height={112}>
                  <Typography
                    variant="body1"
                    style={profileView_style.linkSx}
                    onClick={() => handleEdit()}
                    id="edit"
                  >
                    <EditIcon />
                  </Typography>

                  <Badge
                    overlap="circular"
                    anchorOrigin={{
                      vertical: 'bottom',
                      horizontal: 'right',
                    }}
                    sx={{
                      ...profileView_style.badgeSx,
                      opacity: profileUpdateLoading ? 0.5 : 1,
                    }}
                    badgeContent={
                      <label htmlFor="uplodebtn">
                        <Box sx={profileView_style.cameraSx}>
                          {profilePicture ? (
                            <TrashIcon
                              onClick={() => setTrashDrawerOpen(true)}
                            />
                          ) : (
                            <CameraIcon rootStyle={{ color: 'primary.main' }} />
                          )}
                          {!profilePicture && (
                            <input
                              hidden
                              onChange={handleProfilePicUpload}
                              type="file"
                              id="uplodebtn"
                              name="img"
                              accept="image/*"
                            />
                          )}
                        </Box>
                      </label>
                    }
                  >
                    <Avatar
                      sx={profileView_style.profileSx}
                      alt="profilePicture"
                      src={profilePicture}
                      variant="square"
                    >
                      {name?.slice(0, 1) ?? 'A'}
                    </Avatar>
                  </Badge>
                </Grid>
              </Grid>

              <Stack spacing={2} alignItems="center" width="100%">
                <Typography sx={{ fontWeight: 600, fontSize: '18px' }}>
                  {name}
                </Typography>

                <Stack spacing={1.5} width="100%">
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <MobileIcon />
                    <Typography
                      variant="body2"
                      sx={profileView_style.subnameSx}
                    >
                      {mobileNumber ? `${countryCode} ${mobileNumber}` : '-'}
                    </Typography>
                  </Stack>

                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <RoleIcon />
                    <Typography
                      variant="body2"
                      sx={profileView_style.subnameSx}
                    >
                      {roleName ? roleConstruct(roleName) : '-'}
                    </Typography>
                  </Stack>
                </Stack>
              </Stack>
            </Stack>
          </Box>
        </Container>

        <Box sx={profileView_style.paperSx}>
          <Box>
            <Box sx={{ pt: 2, pb: 3 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  pt: 2.5,
                  fontWeight: 500,
                }}
              >
                <Grid
                  container
                  display="flex"
                  justifyContent="space-between"
                  pb={2}
                >
                  <Grid item>
                    <IconButton
                      sx={profileView_style.logoutSx}
                      disableRipple
                      onClick={() => handleDrawerOpen()}
                      id="logout"
                    >
                      <Box sx={profileView_style.profilexSx}>
                        <LogoutIcon
                          style={{
                            ml: 0.5,
                            pt: 0.5,
                          }}
                        />
                      </Box>
                      <Typography
                        variant="body2"
                        sx={{
                          color: 'error.main',
                          p: '0px 10px',
                          fontWeight: 500,
                        }}
                      >
                        Logout
                      </Typography>
                    </IconButton>
                  </Grid>
                  <Grid item>
                    <span
                      style={{
                        color: 'text.hint',
                        fontSize: '10px',
                      }}
                    >{`Version: ${localStorage.getItem(
                      localStorageKeys?.version,
                    )}`}</span>
                  </Grid>
                </Grid>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {drawerOpen && (
        <Drawer
          show={drawerOpen}
          onCloseDrawer={() => setDrawerOpen(false)}
          rootStyle={profileView_style.drawerRootSx}
          footer={
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                onClick={() => setDrawerOpen(false)}
                buttonStyle={profileView_style.cancelBtnSx}
              >
                Cancel
              </Button>
              <Button
                onClick={() => logout()}
                buttonStyle={profileView_style.callButtonSx}
              >
                Logout
              </Button>
            </Box>
          }
        >
          <Box sx={profileView_style.logoutConfirmSx}>
            <Box>
              <LogoutConfirmIcon />
              <Typography
                variant="body2"
                sx={{ color: 'common.black100', fontWeight: 500 }}
              >
                Are you sure you want to Logout?
              </Typography>
            </Box>
          </Box>
        </Drawer>
      )}

      {trashDrawerOpen && (
        <Drawer
          show={trashDrawerOpen}
          rootStyle={profileView_style.drawerRootSx}
          onCloseDrawer={() => setTrashDrawerOpen(false)}
          footer={
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                buttonStyle={profileView_style.cancelBtnSx}
                onClick={() => setTrashDrawerOpen(false)}
                disabled={loading}
              >
                Cancel
              </Button>

              <Button
                onClick={() => removeProfilePic()}
                buttonStyle={profileView_style.callButtonSxx}
                loading={loading}
              >
                Remove
              </Button>
            </Box>
          }
        >
          <Box sx={profileView_style.logoutConfirmSx}>
            <Box>
              <TrashWithBorder />
              <Typography
                variant="body2"
                sx={{ color: '#0F0B11', fontWeight: 500, mt: 2 }}
              >
                Remove profile picture?
              </Typography>
            </Box>
          </Box>
        </Drawer>
      )}
    </Layout>
  );
}
