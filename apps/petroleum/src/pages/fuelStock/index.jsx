import { Box, Grid, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useMaster } from '@petroleum/store/master';
import { useFuelStock } from '@petroleum/store/fuelStock';
import { Button, Dropdown, Input, Label } from '@petroleum/ui/atoms';
import { Drawer } from '@petroleum/ui/atoms/drawer';
import { FuelStockCardList } from '@petroleum/ui/components/fuelStockCardList';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
  validateVehicelNumber,
} from '@petroleum/utils';
import { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';
import { fuel_stock_style } from './style';
import { FilterToggleButton } from '@petroleum/ui/components/filterToggleButton';

export default function FuelStock(props) {
  const { className = '', ...rest } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const {
    fuelStockState,
    getFuelStockData,
    upsertLoading,
    clearEditFuelStockData,
    updateFuelStockData,
    isIamValidToSave,
    upsertFuelStock,
    getAvailableFuelTypeDataByBranchId,
  } = useFuelStock();

  const {
    availableFuelTypeData,
    companyId,
    locationId,
    branchId,
    fuelTypeId,
    stockIn,
    available,
    capacity,
    amount,
    vehicleNumber,
    remarks,
    error,
  } = fuelStockState;

  const {
    getCompanyMasterData,
    getLocationMasterData,
    getBranchMasterData,
    masterState,
  } = useMaster();
  const { companyMasterData, locationMasterData, branchMasterData } =
    masterState;

  // HANDLE FUEL STOCK DATA CAHNGE
  const handleChange = async (key, value, limit) => {
    if (limit) {
      if (value?.length > limit) {
        return;
      }
    }
    updateFuelStockData(key, value);
    // GET LOCATION MASTER DATA BY COMPANY
    if (key === 'companyId') {
      await getLocationMasterData(value);
    }
    // GET BRANCH MASTER DATA BY COMPANY & LOCAION
    else if (key === 'locationId') {
      await getBranchMasterData(companyId, value);
    } else if (key === 'branchId') {
      await getAvailableFuelTypeDataByBranchId(value);
    }
  };

  // ADD FUEL STOCK DRAWER OPEN FUNCTION
  const addFuelStock = async () => {
    await clearEditFuelStockData();
    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      await getCompanyMasterData();
    } else if (checkRolePermission('admin', authTokenData?.roles)) {
      await getLocationMasterData(authTokenData?.companyId);
    } else if (checkRolePermission('locationManager', authTokenData?.roles)) {
      await getBranchMasterData(
        authTokenData?.companyId,
        authTokenData?.locationId,
      );
    } else if (checkRolePermission('branchManager', authTokenData?.roles)) {
      await getAvailableFuelTypeDataByBranchId(authTokenData?.branchId);
    }

    setDrawerOpen(true);
  };

  // CANCEL FUEL STOCK UPSERT
  const onCancel = () => {
    setDrawerOpen(false);
    clearEditFuelStockData();
  };

  const getInitialData = async () => {
    await getFuelStockData(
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

  // FUEL STOCK UPSERT
  const onUpsertFuelStock = async () => {
    const result = isIamValidToSave(authTokenData?.roles);
    if (result) {
      if (
        vehicleNumber?.length === 0 ||
        (vehicleNumber?.length > 0 && validateVehicelNumber(vehicleNumber))
      ) {
        const resCode = await upsertFuelStock(authTokenData);
        if (resCode === 200) {
          onCancel();
          getInitialData();
        }
      } else {
        toast.error('Invalid vehicle number.');
      }
    }
  };

  // GET PROFILE DATA
  useEffect(() => {
    getInitialData();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={fuel_stock_style.boxRootSx}>
        <Screenlayout
          title="Fuel Stock"
          className={`class ${className}`}
          backRequired
          backRoute={petroleumRoutes?.home}
          notshowFooter={true}
          buttonName={'Add'}
          buttonFnc={addFuelStock}
          buttonRequired={
            checkRolePermission(
              'superAdmin_admin_locationManager_branchManager',
              authTokenData?.roles,
            )
              ? true
              : false
          }
        >
          <FuelStockCardList />

          <Drawer
            show={drawerOpen}
            header={'Add Fuel Stock'}
            drawerRightClose
            onCloseDrawer={() => onCancel()}
            headerStyle={{
              fontSize: '16px',
              fontWeight: 600,
              textTransform: 'capitalize',
              textAlign: 'left',
            }}
            rootStyle={fuel_stock_style.drawerSx}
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
                  buttonStyle={fuel_stock_style.cancelBtnSx}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => onUpsertFuelStock()}
                  loading={upsertLoading}
                  buttonStyle={fuel_stock_style.applyBtnSx}
                >
                  {'Save'}
                </Button>
              </Box>
            }
          >
            <Box py={0.5} px={1}>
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
                    />
                  </Grid>
                </Box>
              )}

              <Box pb={1}>
                <Grid item xs={12}>
                  <Label isRequired>Fuel Type</Label>
                  <Box sx={fuel_stock_style.suggestionSx} display="flex">
                    <Grid container display="flex" columnSpacing={1}>
                      {Array.isArray(availableFuelTypeData) &&
                      availableFuelTypeData?.length > 0 ? (
                        availableFuelTypeData.map((value, index) => (
                          <Grid item>
                            <FilterToggleButton
                              id={`filter_${index}`}
                              key={`${index}`}
                              label={value?.shortName ?? ''}
                              value={value?.id ?? ''}
                              filterType={'fuelTypeId'}
                              handleClick={handleChange}
                              filterData={fuelTypeId}
                            />
                          </Grid>
                        ))
                      ) : (
                        <Typography
                          fontSize={10}
                          fontWeight={400}
                          sx={{
                            padding: '8px 0px 8px 16px',
                            color: 'text.secondary',
                          }}
                        >
                          {'No data found'}
                        </Typography>
                      )}
                    </Grid>
                    {error?.fuelTypeId && (
                      <Typography
                        sx={{ mt: 0.5 }}
                        variant="caption"
                        color="error"
                      >
                        {error?.fuelTypeId}
                      </Typography>
                    )}
                  </Box>
                </Grid>
              </Box>

              <Box pb={1}>
                <Grid item xs={12}>
                  <Grid container>
                    <Grid item xs={4}>
                      <Label htmlFor="stockIn" isRequired>
                        Stock In (Ltr)
                      </Label>
                      <Input
                        id="stockIn"
                        textFieldStyle={fuel_stock_style.nameFieldSx}
                        onChange={(e) => {
                          handleChange('stockIn', e.target.value, 6);
                        }}
                        isError={!!error?.stockIn}
                        errorMessage={error?.stockIn}
                        value={stockIn}
                        fullWidth
                        type={'number'}
                      />
                    </Grid>
                    <Grid item xs={4} pl={1}>
                      <Label htmlFor="available">Available (Ltr)</Label>
                      <Input
                        id="available"
                        textFieldStyle={fuel_stock_style.nameFieldSx}
                        value={available}
                        fullWidth
                        disabled
                      />
                    </Grid>
                    <Grid item xs={4} pl={1}>
                      <Label htmlFor="capacity">Capacity (Ltr)</Label>
                      <Input
                        id="capacity"
                        textFieldStyle={fuel_stock_style.nameFieldSx}
                        value={capacity}
                        fullWidth
                        disabled
                      />
                    </Grid>
                  </Grid>
                </Grid>
              </Box>

              <Box pb={1}>
                <Grid item xs={12}>
                  <Label htmlFor="amount">Amount Payable</Label>
                  <Input
                    id="amount"
                    textFieldStyle={fuel_stock_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('amount', e.target.value, 10);
                    }}
                    isError={!!error?.amount}
                    errorMessage={error?.amount}
                    value={amount}
                    fullWidth
                    type={'number'}
                  />
                </Grid>
              </Box>

              <Box pb={1}>
                <Grid item xs={12}>
                  <Label htmlFor="vehicleNumber">Vehicle Number</Label>
                  <Input
                    id="vehicleNumber"
                    textFieldStyle={fuel_stock_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('vehicleNumber', e.target.value, 10);
                    }}
                    value={vehicleNumber}
                    fullWidth
                  />
                </Grid>
              </Box>

              <Box pb={1}>
                <Grid item xs={12}>
                  <Label htmlFor="remarks">Remarks</Label>
                  <Input
                    id="remarks"
                    isMulti
                    textFieldStyle={fuel_stock_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('remarks', e.target.value);
                    }}
                    value={remarks}
                    fullWidth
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
