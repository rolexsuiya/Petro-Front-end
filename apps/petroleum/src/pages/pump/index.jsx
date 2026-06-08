import { Box, Grid } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useMaster } from '@petroleum/store/master';
import { usePump } from '@petroleum/store/pump';
import { Button, Dropdown, Input, Label } from '@petroleum/ui/atoms';
import { Drawer } from '@petroleum/ui/atoms/drawer';
import { PumpCardList } from '@petroleum/ui/components/pumpCardList';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { pump_style } from './style';

export default function Pump(props) {
  const { className = '', ...rest } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [edit, setEdit] = useState(false);

  const [changesMade, setChangesMade] = useState(false);

  const {
    pumpState,
    getPumpData,
    upsertLoading,
    clearEditPumpData,
    updatePumpData,
    isIamValidToSave,
    upsertPump,
    loading,
  } = usePump();

  const {
    pumpData,
    companyId,
    locationId,
    branchId,
    pumpNumber,
    pumpType,
    error,
  } = pumpState;

  const {
    getCompanyMasterData,
    getLocationMasterData,
    getBranchMasterData,
    getPumpTypeMasterData,
    masterState,
  } = useMaster();
  const {
    companyMasterData,
    locationMasterData,
    branchMasterData,
    pumpTypeMasterData,
  } = masterState;

  // HANDLE PUMP DATA CAHNGE
  const handleChange = async (key, value, limit) => {
    if (limit) {
      if (value?.length > limit) {
        return;
      }
    }
    updatePumpData(key, value);
    // GET LOCATION MASTER DATA BY COMPANY
    if (key === 'companyId') {
      await getLocationMasterData(value);
    }
    // GET BRANCH MASTER DATA BY COMPANY & LOCAION
    else if (key === 'locationId') {
      await getBranchMasterData(companyId, value);
    }
    if (edit) {
      setChangesMade(true);
    }
  };

  // ADD PUMP DRAWER OPEN FUNCTION
  const addPump = async () => {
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

    await getPumpTypeMasterData();
    clearEditPumpData();
    setEdit(false);
    setDrawerOpen(true);
  };

  // EDIT PUMP DRAWER OPEN FUNCTION
  const editClick = () => {
    setEdit(true);
    setDrawerOpen(true);
  };

  // CANCEL PUMP UPSERT
  const onCancel = () => {
    setEdit(false);
    setDrawerOpen(false);
    clearEditPumpData();
    setChangesMade(false);
  };

  const getInitialData = async () => {
    await getPumpData(
      0,
      10,
      '',
      checkRolePermission('superAdmin', authTokenData?.roles)
        ? ''
        : (authTokenData?.companyId ?? ''),
      checkRolePermission('superAdmin_admin', authTokenData?.roles)
        ? ''
        : (authTokenData?.locationId ?? ''),
      checkRolePermission(
        'superAdmin_admin_locationManager',
        authTokenData?.roles,
      )
        ? ''
        : (authTokenData?.branchId ?? ''),
      false,
    );
  };

  // PUMP UPSERT
  const onUpsertPump = async () => {
    if (edit && !changesMade) {
      return toast.error('Make changes to update.');
    }
    const result = isIamValidToSave(authTokenData?.roles);

    if (result) {
      const resCode = await upsertPump(authTokenData);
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
      <Box sx={pump_style.boxRootSx}>
        <Screenlayout
          title="Pump"
          className={`class ${className}`}
          backRequired
          backRoute={petroleumRoutes?.home}
          notshowFooter={true}
          buttonName={'Add'}
          buttonFnc={addPump}
          buttonRequired={
            checkRolePermission(
              'superAdmin_admin_locationManager_branchManager',
              authTokenData?.roles,
            )
              ? true
              : false
          }
          masterchildStyle={
            loading === false &&
            loading !== null &&
            Array.isArray(pumpData) &&
            pumpData?.length === 0 && {
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
              height: '71.4vh',
              pt: 0,
            }
          }
        >
          <PumpCardList editClick={editClick} />

          <Drawer
            show={drawerOpen}
            header={edit ? 'Edit Pump' : 'Add Pump'}
            drawerRightClose
            onCloseDrawer={() => onCancel()}
            headerStyle={{
              fontSize: '16px',
              fontWeight: 600,
              // color: 'common.black200',
              textTransform: 'capitalize',
              textAlign: 'left',
            }}
            rootStyle={pump_style.drawerSx}
            closeStyle={{
              // color: 'common.black',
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
                  buttonStyle={pump_style.cancelBtnSx}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => onUpsertPump()}
                  loading={upsertLoading}
                  buttonStyle={pump_style.applyBtnSx}
                >
                  {edit ? 'Update' : 'Save'}
                </Button>
              </Box>
            }
          >
            <Box py={0.5} px={1} pb={2}>
              {checkRolePermission('superAdmin', authTokenData?.roles) && (
                <Box pb={1}>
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
                </Box>
              )}
              {checkRolePermission(
                'superAdmin_admin',
                authTokenData?.roles,
              ) && (
                <Box pb={1}>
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
                </Box>
              )}

              {checkRolePermission(
                'superAdmin_admin_locationManager',
                authTokenData?.roles,
              ) && (
                <Box pb={1}>
                  <Grid item xs={12}>
                    <Label isRequired>Choose Branch</Label>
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
                </Box>
              )}

              <Box pb={1}>
                <Grid item xs={12}>
                  <Label htmlFor="pumpNumber" isRequired>
                    {'Pump Number'}
                  </Label>
                  <Input
                    id="pumpNumber"
                    textFieldStyle={pump_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('pumpNumber', e.target.value, 50);
                    }}
                    isError={!!error?.pumpNumber}
                    errorMessage={error?.pumpNumber}
                    value={pumpNumber}
                    fullWidth
                    type={'number'}
                  />
                </Grid>
              </Box>
              <Box pb={1}>
                <Grid item xs={12}>
                  <Label isRequired>Pump Type</Label>
                  <Dropdown
                    selectOption={pumpTypeMasterData}
                    datatestid="pumpType"
                    value={pumpType}
                    onChange={(value) => {
                      handleChange('pumpType', value?.target?.value);
                    }}
                    isError={!!error?.pumpType}
                    helperText={error?.pumpType}
                    // disabled={isView}
                  />
                </Grid>
              </Box>
            </Box>
          </Drawer>
        </Screenlayout>
      </Box>
    </Box>
  );
}
