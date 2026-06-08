import { Box, Grid, Typography } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useMaster } from '@petroleum/store/master';
import { usePrice } from '@petroleum/store/price';
import { Button, Dropdown, Input, Label } from '@petroleum/ui/atoms';
import { Drawer } from '@petroleum/ui/atoms/drawer';
import { FilterToggleButton } from '@petroleum/ui/components/filterToggleButton';
import { PriceCardList } from '@petroleum/ui/components/priceCardList';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { price_style } from './style';

export default function Price(props) {
  const { className = '', ...rest } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const {
    priceState,
    getPriceData,
    upsertLoading,
    clearEditPriceData,
    updatePriceData,
    upsertPrice,
    loading,
    isIamValidToSave,
    getPriceDataByFuelType,
  } = usePrice();

  const {
    priceData,
    companyName,
    locationName,
    locationId,
    fuelTypeId,
    initialPrice,
    updatedPrice,
    priceDifference,
    error,
  } = priceState;

  const { masterState } = useMaster();
  const { pumpTypeMasterData } = masterState;

  // HANDLE PRICE DATA CAHNGE
  const handleChange = async (key, value, limit) => {
    if (limit) {
      if (value?.length > limit) {
        return;
      }
    }
    if (key === 'fuelTypeId') {
      await getPriceDataByFuelType(
        value,
        checkRolePermission('superAdmin_admin', authTokenData?.roles)
          ? locationId
          : authTokenData?.locationId,
      );
    } else {
      updatePriceData(key, value);
    }
  };

  // EDIT PRICE DRAWER OPEN FUNCTION
  const editClick = () => {
    setDrawerOpen(true);
  };

  // CANCEL PRICE UPSERT
  const onCancel = () => {
    setDrawerOpen(false);
    clearEditPriceData();
  };

  const getInitialData = async () => {
    await getPriceData(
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

  // PRICE UPSERT
  const onUpsertPrice = async () => {
    const result = isIamValidToSave();

    if (result) {
      if (priceDifference !== 0) {
        const resCode = await upsertPrice();
        if (resCode === 200) {
          onCancel();
          getInitialData();
        }
      } else {
        toast.error(
          'To update the fuel price, it must be different from the current price.',
        );
      }
    }
  };

  // GET PROFILE DATA
  useEffect(() => {
    getInitialData();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={price_style.boxRootSx}>
        <Screenlayout
          title="Price"
          className={`class ${className}`}
          backRequired
          backRoute={petroleumRoutes?.home}
          notshowFooter={true}
          masterchildStyle={
            loading === false &&
            loading !== null &&
            Array.isArray(priceData) &&
            priceData?.length === 0 && {
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
              height: '71.4vh',
              pt: 0,
            }
          }
        >
          <PriceCardList editClick={editClick} />

          <Drawer
            show={drawerOpen}
            header={'Update Fuel Price'}
            drawerRightClose
            onCloseDrawer={() => onCancel()}
            headerStyle={{
              fontSize: '16px',
              fontWeight: 600,
              // color: 'common.black200',
              // textTransform: 'capitalize',
              textAlign: 'left',
            }}
            rootStyle={price_style.drawerSx}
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
                  buttonStyle={price_style.cancelBtnSx}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => onUpsertPrice()}
                  loading={upsertLoading}
                  buttonStyle={price_style.applyBtnSx}
                >
                  {'Update'}
                </Button>
              </Box>
            }
          >
            <Box py={0.5} px={1} pb={2}>
              <Grid container spacing={2}>
                {checkRolePermission('superAdmin', authTokenData?.roles) && (
                  <Grid item xs={12}>
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      textFieldStyle={price_style.nameFieldSx}
                      value={companyName}
                      fullWidth
                      disabled
                    />
                  </Grid>
                )}
                {checkRolePermission(
                  'superAdmin_admin',
                  authTokenData?.roles,
                ) && (
                  <Grid item xs={12}>
                    <Label htmlFor="locationName">Location Name</Label>
                    <Input
                      id="locationName"
                      textFieldStyle={price_style.nameFieldSx}
                      value={locationName}
                      fullWidth
                      disabled
                    />
                  </Grid>
                )}

                <Grid item xs={12}>
                  <Label isRequired>Fuel Type</Label>
                  <Box sx={price_style.suggestionSx} display="flex">
                    <Grid container display="flex" columnSpacing={1}>
                      {Array.isArray(pumpTypeMasterData) &&
                      pumpTypeMasterData?.length > 0 ? (
                        pumpTypeMasterData.map((value, index) => (
                          <Grid item>
                            <FilterToggleButton
                              id={`filter_${index}`}
                              key={`${index}`}
                              label={value?.label ?? ''}
                              value={value?.value ?? ''}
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

                <Grid item xs={6}>
                  <Label htmlFor="initialPrice">{'Current Price'}</Label>
                  <Input
                    id="initialPrice"
                    textFieldStyle={price_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('initialPrice', e.target.value, 10);
                    }}
                    value={initialPrice}
                    fullWidth
                    type={'number'}
                    disabled
                  />
                </Grid>

                <Grid item xs={6}>
                  <Label isRequired htmlFor="updatedPrice">
                    {'To Update Price'}
                  </Label>

                  <Input
                    id="updatedPrice"
                    textFieldStyle={price_style.nameFieldSx}
                    onChange={(e) => {
                      handleChange('updatedPrice', e.target.value, 10);
                    }}
                    isError={!!error?.updatedPrice}
                    errorMessage={error?.updatedPrice}
                    value={updatedPrice}
                    fullWidth
                    type={'number'}
                    disabled={!fuelTypeId}
                  />
                  {/* {fuelTypeId &&
                    (priceDifference !== 0 || priceDifference !== 0.0) && (
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          background:
                            priceDifference > 0 ? '#25C460' : '#F44F5A',
                          borderRadius: '12px',
                          padding: '4px 10px',
                          mr: 1,
                          cursor: 'pointer',
                        }}
                      >
                        <Typography sx={price_style.insightsTextSxx}>
                          {numberToRupeeFormat(priceDifference)}
                        </Typography>
                        {priceDifference > 0 ? (
                          <UpWhiteIcon width={10} height={10} />
                        ) : (
                          <DownWhiteIcon width={10} height={10} />
                        )}
                      </Box>
                    )} */}
                </Grid>
              </Grid>
            </Box>
          </Drawer>
        </Screenlayout>
      </Box>
    </Box>
  );
}
