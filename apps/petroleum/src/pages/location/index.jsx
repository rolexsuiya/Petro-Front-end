import { Box, Grid, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useLocation } from '@petroleum/store/location';
import { useMaster } from '@petroleum/store/master';
import {
  Button,
  Dropdown,
  Input,
  Label,
  UploadCloseIcon,
  UploadIcon,
} from '@petroleum/ui/atoms';
import { Drawer } from '@petroleum/ui/atoms/drawer';
import { LocationCardList } from '@petroleum/ui/components/locationCardList';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import { UploadCard } from '@petroleum/ui/components/uploadCard';
import {
  checkRolePermission,
  handleUploadFile,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { location_style } from './style';

export default function Location(props) {
  const { className = '', ...rest } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [edit, setEdit] = useState(false);

  const [changesMade, setChangesMade] = useState(false);

  const {
    locationState,
    getLocationData,
    upsertLoading,
    clearEditLocationData,
    updateLocationData,
    isIamValidToSave,
    upsertLocation,
    updateLocationImage,
    loading,
  } = useLocation();

  const {
    locationData,
    companyId,
    locationName,
    locationAddress,
    locationImage,
    locationImageDetail,
    petrolPrice,
    speedPetrolPrice,
    dieselPrice,
    lpgGasPrice,
    cngGasPrice,
    oilPrice,
    id,
    error,
  } = locationState;

  const { getCompanyMasterData, masterState } = useMaster();
  const { companyMasterData } = masterState;

  // HANDLE LOCATION DATA CAHNGE
  const handleChange = (key, value, limit) => {
    if (limit) {
      if (value?.length > limit) {
        return;
      }
    }
    updateLocationData(key, value);
    if (edit) {
      setChangesMade(true);
    }
  };

  // ADD LOCATION DRAWER OPEN FUNCTION
  const addLocation = async () => {
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      await getCompanyMasterData();
    }

    setEdit(false);
    setDrawerOpen(true);
  };

  // EDIT LOCATION DRAWER OPEN FUNCTION
  const editClick = () => {
    setEdit(true);
    setDrawerOpen(true);
  };

  // CANCEL LOCATION UPSERT
  const onCancel = () => {
    setEdit(false);
    setDrawerOpen(false);
    clearEditLocationData();
    setChangesMade(false);
  };

  // LOCATION UPSERT
  const onUpsertLocation = async () => {
    if (edit && !changesMade) {
      return toast.error('Make changes to update.');
    }
    const result = isIamValidToSave(authTokenData?.roles);
    if (result) {
      if (
        [
          petrolPrice,
          speedPetrolPrice,
          dieselPrice,
          lpgGasPrice,
          cngGasPrice,
          oilPrice,
        ].every((val) => val === null)
      ) {
        return toast.error(
          'Please provide at least one fuel price to proceed.',
        );
      } else {
        let payload = {
          id: id ?? '',
          companyId: checkRolePermission('superAdmin', authTokenData?.roles)
            ? companyId
            : checkRolePermission('admin', authTokenData?.roles)
              ? authTokenData?.companyId
              : '',
          locationName: locationName ?? '',
          locationAddress: locationAddress ?? '',
          locationImage: locationImage ?? '',
          locationImageDetail: locationImageDetail ?? {},
          petrolPrice: petrolPrice ?? undefined,
          speedPetrolPrice: speedPetrolPrice ?? undefined,
          dieselPrice: dieselPrice ?? undefined,
          lpgGasPrice: lpgGasPrice ?? undefined,
          cngGasPrice: cngGasPrice ?? undefined,
          oilPrice: oilPrice ?? undefined,
        };
        const resCode = await upsertLocation(payload);
        if (resCode === 200) {
          onCancel();
          getLocationData(
            0,
            10,
            '',
            checkRolePermission('superAdmin_admin', authTokenData?.roles)
              ? ''
              : (authTokenData?.companyId ?? ''),
            false,
          );
        }
      }
    }
  };

  // UPLOAD LOCATION LOGO
  const handleUploadLocationImage = async (e) => {
    const [res] = await handleUploadFile(e.target.files);
    if (res?.message === 'Upload Successfully!') {
      updateLocationImage(res?.downloadUrl, res);
      if (edit) {
        setChangesMade(true);
      }
    }
  };

  // LOCATION LOGO DELETE
  const logoDelete = () => {
    updateLocationImage('', {});
    if (edit) {
      setChangesMade(true);
    }
  };

  const getInitialData = async () => {
    await getLocationData(
      0,
      10,
      '',
      checkRolePermission('superAdmin_admin', authTokenData?.roles)
        ? ''
        : (authTokenData?.companyId ?? ''),
      false,
    );
  };

  // GET PROFILE DATA
  useEffect(() => {
    getInitialData();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={location_style.boxRootSx}>
        <Screenlayout
          title="Location"
          className={`class ${className}`}
          backRequired
          backRoute={petroleumRoutes?.home}
          notshowFooter={true}
          buttonName={'Add'}
          buttonFnc={addLocation}
          buttonRequired={
            checkRolePermission('superAdmin_admin', authTokenData?.roles)
              ? true
              : false
          }
          masterchildStyle={
            loading === false &&
            loading !== null &&
            Array.isArray(locationData) &&
            locationData?.length === 0 && {
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
              height: '71.4vh',
              pt: 0,
            }
          }
        >
          <LocationCardList editClick={editClick} />

          <Drawer
            show={drawerOpen}
            header={edit ? 'Edit Location' : 'Add Location'}
            drawerRightClose
            onCloseDrawer={() => onCancel()}
            headerStyle={{
              fontSize: '16px',
              fontWeight: 600,
              textAlign: 'left',
            }}
            rootStyle={location_style.drawerSx}
            closeStyle={{
              height: '16px',
              width: '14px',
              mr: 0.8,
            }}
            height={'60vh'}
            childrenStyle={{ p: 1 }}
            footer={
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  onClick={() => onCancel()}
                  disabled={upsertLoading}
                  buttonStyle={location_style.cancelBtnSx}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => onUpsertLocation()}
                  loading={upsertLoading}
                  buttonStyle={location_style.applyBtnSx}
                >
                  {edit ? 'Update' : 'Save'}
                </Button>
              </Box>
            }
          >
            <Box px={1} pb={1.5}>
              <Grid container spacing={2}>
                {checkRolePermission('superAdmin', authTokenData?.roles) && (
                  <Grid item xs={12}>
                    <Label isRequired>Choose Company</Label>
                    <Dropdown
                      selectOption={companyMasterData}
                      datatestid="companyId"
                      value={companyId}
                      onChange={(value) => {
                        handleChange('companyId', value?.target?.value);
                      }}
                      isError={!!error?.companyId}
                      helperText={error?.companyId}
                      disabled={edit ? true : false}
                    />
                  </Grid>
                )}

                <Grid item xs={12}>
                  <Label htmlFor="locationName" isRequired>
                    Location Name
                  </Label>
                  <Input
                    id="locationName"
                    textFieldStyle={location_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('locationName', e.target.value, 50);
                    }}
                    isError={!!error?.locationName}
                    errorMessage={error?.locationName}
                    value={locationName}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12}>
                  <Label htmlFor="locationAddress" isRequired>
                    Location Address
                  </Label>
                  <Input
                    id="locationAddress"
                    multiline
                    textFieldStyle={location_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('locationAddress', e.target.value, 250);
                    }}
                    isError={!!error?.locationAddress}
                    errorMessage={error?.locationAddress}
                    value={locationAddress}
                    fullWidth
                  />
                </Grid>

                <Grid item xs={12} py={1}>
                  <Label htmlFor="locationImage">{'Location Image'}</Label>
                  {locationImage?.length === 0 && (
                    <Box sx={location_style.activeUploadFileSx}>
                      <Box component="label" sx={location_style.uploadIconSx}>
                        <UploadIcon />
                        <input
                          hidden
                          name="img"
                          accept="image/*"
                          type="file"
                          id="uplodebtnv"
                          onChange={handleUploadLocationImage}
                        />
                      </Box>
                      <Box>
                        <Typography sx={location_style.browseTextSx}>
                          Click to browse and upload
                        </Typography>
                      </Box>
                    </Box>
                  )}
                  {typeof locationImageDetail === 'object' &&
                    !Array.isArray(locationImageDetail) &&
                    locationImageDetail !== null &&
                    Object.keys(locationImageDetail).length > 0 && (
                      <Box mb={1}>
                        <UploadCard
                          key={1}
                          icon={<UploadCloseIcon />}
                          name={locationImageDetail?.filename ?? ''}
                          fileSize={locationImageDetail?.size ?? ''}
                          imageURL={locationImageDetail?.downloadUrl ?? ''}
                          IconOnClick={logoDelete}
                        />
                      </Box>
                    )}
                </Grid>

                <Grid item xs={6}>
                  <Label htmlFor="petrolPrice">Petrol Price</Label>
                  <Input
                    id="petrolPrice"
                    textFieldStyle={location_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('petrolPrice', e.target.value, 6);
                    }}
                    value={petrolPrice}
                    fullWidth
                    type={'number'}
                    disabled={edit ? true : false}
                  />
                </Grid>

                <Grid item xs={6}>
                  <Label htmlFor="speedPetrolPrice">Speed Petrol Price</Label>
                  <Input
                    id="speedPetrolPrice"
                    textFieldStyle={location_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('speedPetrolPrice', e.target.value, 6);
                    }}
                    value={speedPetrolPrice}
                    fullWidth
                    type={'number'}
                    disabled={edit ? true : false}
                  />
                </Grid>

                <Grid item xs={6}>
                  <Label htmlFor="dieselPrice">Diesel Price</Label>
                  <Input
                    id="dieselPrice"
                    textFieldStyle={location_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('dieselPrice', e.target.value, 6);
                    }}
                    value={dieselPrice}
                    fullWidth
                    type={'number'}
                    disabled={edit ? true : false}
                  />
                </Grid>

                <Grid item xs={6}>
                  <Label htmlFor="lpgGasPrice">LPG Gas Price</Label>
                  <Input
                    id="lpgGasPrice"
                    textFieldStyle={location_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('lpgGasPrice', e.target.value, 6);
                    }}
                    value={lpgGasPrice}
                    fullWidth
                    type={'number'}
                    disabled={edit ? true : false}
                  />
                </Grid>

                <Grid item xs={6}>
                  <Label htmlFor="cngGasPrice">CNG Gas Price</Label>
                  <Input
                    id="cngGasPrice"
                    textFieldStyle={location_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('cngGasPrice', e.target.value, 6);
                    }}
                    value={cngGasPrice}
                    fullWidth
                    type={'number'}
                    disabled={edit ? true : false}
                  />
                </Grid>

                <Grid item xs={6}>
                  <Label htmlFor="oilPrice">Oil Price</Label>
                  <Input
                    id="oilPrice"
                    textFieldStyle={location_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('oilPrice', e.target.value, 6);
                    }}
                    value={oilPrice}
                    fullWidth
                    type={'number'}
                    disabled={edit ? true : false}
                  />
                </Grid>
              </Grid>
            </Box>
          </Drawer>
        </Screenlayout>
      </Box>
    </Box>
  );
}
