import { Box, Grid, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useBranch } from '@petroleum/store/branch';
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
import { BranchCardList } from '@petroleum/ui/components/branchCardList';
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
import { branch_style } from './style';

export default function Branch(props) {
  const { className = '', ...rest } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [edit, setEdit] = useState(false);

  const [changesMade, setChangesMade] = useState(false);

  const {
    branchState,
    getBranchData,
    loading,
    upsertLoading,
    clearEditBranchData,
    updateBranchData,
    isIamValidToSave,
    upsertBranch,
    updateBranchImage,
  } = useBranch();

  const {
    branchData,
    companyId,
    locationId,
    branchName,
    branchAddress,
    branchImage,
    branchImageDetail,
    petrolTankMaximumCapacity,
    speedPetrolTankMaximumCapacity,
    dieselTankMaximumCapacity,
    lpgGasTankMaximumCapacity,
    cngGasTankMaximumCapacity,
    oilTankMaximumCapacity,
    id,
    error,
  } = branchState;

  const { getCompanyMasterData, getLocationMasterData, masterState } =
    useMaster();
  const { companyMasterData, locationMasterData } = masterState;

  // HANDLE BRANCH DATA CAHNGE
  const handleChange = async (key, value, limit) => {
    if (limit) {
      if (value?.length > limit) {
        return;
      }
    }
    updateBranchData(key, value);
    // GET LOCATION MASTER DATA BY COMPANY
    if (key === 'companyId') {
      await getLocationMasterData(value);
    }
    if (edit) {
      setChangesMade(true);
    }
  };

  // ADD BRANCH DRAWER OPEN FUNCTION
  const addBranch = async () => {
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      await getCompanyMasterData();
    } else if (checkRolePermission('admin', authTokenData?.roles)) {
      await getLocationMasterData(authTokenData?.companyId);
    }
    setEdit(false);
    setDrawerOpen(true);
  };

  // EDIT BRANCH DRAWER OPEN FUNCTION
  const editClick = () => {
    setEdit(true);
    setDrawerOpen(true);
  };

  // CANCEL BRANCH UPSERT
  const onCancel = () => {
    setEdit(false);
    setDrawerOpen(false);
    clearEditBranchData();
    setChangesMade(false);
  };

  // UPLOAD BRANCH LOGO
  const handleUploadBranchImage = async (e) => {
    const [res] = await handleUploadFile(e.target.files);
    if (res?.message === 'Upload Successfully!') {
      updateBranchImage(res?.downloadUrl, res);
      if (edit) {
        setChangesMade(true);
      }
    }
  };

  // BRANCH LOGO DELETE
  const logoDelete = () => {
    updateBranchImage('', {});
    if (edit) {
      setChangesMade(true);
    }
  };

  const getInitialData = async () => {
    await getBranchData(
      0,
      10,
      '',
      checkRolePermission('superAdmin', authTokenData?.roles)
        ? ''
        : (authTokenData?.companyId ?? ''),
      checkRolePermission('superAdmin_admin', authTokenData?.roles)
        ? ''
        : (authTokenData?.locationId ?? ''),
      false,
    );
  };

  // BRANCH UPSERT
  const onUpsertBranch = async () => {
    if (edit && !changesMade) {
      return toast.error('Make changes to update.');
    }
    const result = isIamValidToSave(authTokenData?.roles);

    if (result) {
      const payload = {
        id: id ?? '',
        locationId: checkRolePermission(
          'superAdmin_admin',
          authTokenData?.roles,
        )
          ? locationId
          : authTokenData?.locationId,
        branchName: branchName ?? '',
        branchAddress: branchAddress ?? '',
        branchImage: branchImage ?? '',
        branchImageDetail: branchImageDetail ?? {},
        petrolTankMaximumCapacity: petrolTankMaximumCapacity ?? undefined,
        speedPetrolTankMaximumCapacity:
          speedPetrolTankMaximumCapacity ?? undefined,
        dieselTankMaximumCapacity: dieselTankMaximumCapacity ?? undefined,
        lpgGasTankMaximumCapacity: lpgGasTankMaximumCapacity ?? undefined,
        cngGasTankMaximumCapacity: cngGasTankMaximumCapacity ?? undefined,
        oilTankMaximumCapacity: oilTankMaximumCapacity ?? undefined,
      };
      const resCode = await upsertBranch(payload);
      if (resCode === 200) {
        onCancel();
        getInitialData();
      }
    }
  };

  // GET PROFILE DATA
  useEffect(() => {
    getInitialData();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={branch_style.boxRootSx}>
        <Screenlayout
          title="Branch"
          className={`class ${className}`}
          backRequired
          backRoute={petroleumRoutes?.home}
          notshowFooter={true}
          buttonName={'Add'}
          buttonFnc={addBranch}
          buttonRequired={
            checkRolePermission(
              'superAdmin_admin_locationManager',
              authTokenData?.roles,
            )
              ? true
              : false
          }
          masterchildStyle={
            loading === false &&
            loading !== null &&
            Array.isArray(branchData) &&
            branchData?.length === 0 && {
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
              height: '71.4vh',
              pt: 0,
            }
          }
        >
          <BranchCardList editClick={editClick} />

          <Drawer
            show={drawerOpen}
            header={edit ? 'Edit Branch' : 'Add Branch'}
            drawerRightClose
            onCloseDrawer={() => onCancel()}
            headerStyle={{
              fontSize: '16px',
              fontWeight: 600,
              textAlign: 'left',
            }}
            rootStyle={branch_style.drawerSx}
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
                  buttonStyle={branch_style.cancelBtnSx}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => onUpsertBranch()}
                  loading={upsertLoading}
                  buttonStyle={branch_style.applyBtnSx}
                >
                  {edit ? 'Update' : 'Save'}
                </Button>
              </Box>
            }
          >
            <Box py={0.5} px={1} pb={1.5}>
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
                      // disabled={isView}
                    />
                  </Grid>
                )}

                {checkRolePermission(
                  'superAdmin_admin',
                  authTokenData?.roles,
                ) && (
                  <Grid item xs={12}>
                    <Label isRequired>Choose Location</Label>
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
                  <Label htmlFor="branchName" isRequired>
                    {'Branch Name'}
                  </Label>
                  <Input
                    id="branchName"
                    textFieldStyle={branch_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('branchName', e.target.value, 50);
                    }}
                    isError={!!error?.branchName}
                    errorMessage={error?.branchName}
                    value={branchName}
                    fullWidth
                  />
                </Grid>
                <Grid item xs={12}>
                  <Label htmlFor="branchAddress" isRequired>
                    {'Branch Address'}
                  </Label>
                  <Input
                    id="branchAddress"
                    multiline
                    textFieldStyle={branch_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('branchAddress', e.target.value, 250);
                    }}
                    isError={!!error?.branchAddress}
                    errorMessage={error?.branchAddress}
                    value={branchAddress}
                    fullWidth
                  />
                </Grid>

                <Grid item xs={12} py={1}>
                  <Label htmlFor="branchImage">{'Branch Image'}</Label>
                  {branchImage?.length === 0 && (
                    <Box sx={branch_style.activeUploadFileSx}>
                      <Box component="label" sx={branch_style.uploadIconSx}>
                        <UploadIcon />
                        <input
                          hidden
                          name="img"
                          accept="image/*"
                          type="file"
                          id="uplodebtnv"
                          onChange={handleUploadBranchImage}
                        />
                      </Box>
                      <Box>
                        <Typography sx={branch_style.browseTextSx}>
                          Click to browse and upload
                        </Typography>
                      </Box>
                    </Box>
                  )}
                  {typeof branchImageDetail === 'object' &&
                    !Array.isArray(branchImageDetail) &&
                    branchImageDetail !== null &&
                    Object.keys(branchImageDetail).length > 0 && (
                      <Box my={1}>
                        <UploadCard
                          key={1}
                          icon={<UploadCloseIcon />}
                          name={branchImageDetail?.filename ?? ''}
                          fileSize={branchImageDetail?.size ?? ''}
                          imageURL={branchImageDetail?.downloadUrl ?? ''}
                          IconOnClick={logoDelete}
                        />
                      </Box>
                    )}
                </Grid>
                <Grid item xs={12} pt={1} pb={0}>
                  <Typography sx={branch_style.titileSx}>
                    Tank Max Capacity in Ltr
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Label htmlFor="petrolTankMaximumCapacity">Petrol</Label>
                  <Input
                    id="petrolTankMaximumCapacity"
                    textFieldStyle={branch_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange(
                        'petrolTankMaximumCapacity',
                        e.target.value,
                        7,
                      );
                    }}
                    value={petrolTankMaximumCapacity}
                    fullWidth
                    type={'number'}
                    // disabled={edit ? true : false}
                  />
                </Grid>

                <Grid item xs={6}>
                  <Label htmlFor="speedPetrolTankMaximumCapacity">
                    Speed Petrol
                  </Label>
                  <Input
                    id="speedPetrolTankMaximumCapacity"
                    textFieldStyle={branch_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange(
                        'speedPetrolTankMaximumCapacity',
                        e.target.value,
                        7,
                      );
                    }}
                    value={speedPetrolTankMaximumCapacity}
                    fullWidth
                    type={'number'}
                    // disabled={edit ? true : false}
                  />
                </Grid>

                <Grid item xs={6}>
                  <Label htmlFor="dieselTankMaximumCapacity">Diesel</Label>
                  <Input
                    id="dieselTankMaximumCapacity"
                    textFieldStyle={branch_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange(
                        'dieselTankMaximumCapacity',
                        e.target.value,
                        7,
                      );
                    }}
                    value={dieselTankMaximumCapacity}
                    fullWidth
                    type={'number'}
                    // disabled={edit ? true : false}
                  />
                </Grid>

                <Grid item xs={6}>
                  <Label htmlFor="lpgGasTankMaximumCapacity">LPG Gas</Label>
                  <Input
                    id="lpgGasTankMaximumCapacity"
                    textFieldStyle={branch_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange(
                        'lpgGasTankMaximumCapacity',
                        e.target.value,
                        7,
                      );
                    }}
                    value={lpgGasTankMaximumCapacity}
                    fullWidth
                    type={'number'}
                    // disabled={edit ? true : false}
                  />
                </Grid>

                <Grid item xs={6}>
                  <Label htmlFor="cngGasTankMaximumCapacity">CNG Gas</Label>
                  <Input
                    id="cngGasTankMaximumCapacity"
                    textFieldStyle={branch_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange(
                        'cngGasTankMaximumCapacity',
                        e.target.value,
                        7,
                      );
                    }}
                    value={cngGasTankMaximumCapacity}
                    fullWidth
                    type={'number'}
                    // disabled={edit ? true : false}
                  />
                </Grid>

                <Grid item xs={6}>
                  <Label htmlFor="oilTankMaximumCapacity">Oil</Label>
                  <Input
                    id="oilTankMaximumCapacity"
                    textFieldStyle={branch_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('oilTankMaximumCapacity', e.target.value, 7);
                    }}
                    value={oilTankMaximumCapacity}
                    fullWidth
                    type={'number'}
                    // disabled={edit ? true : false}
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
