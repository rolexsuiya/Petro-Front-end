import { Label } from '@atoms/label';
import { Box, Grid, Typography } from '@mui/material';
import { useCreditCustomer } from '@petroleum/store/creditCustomer';
import {
  calculateTotalAmount,
  creditTransactionType,
  localStorageKeys,
  numberToRupeeFormat,
  parseJwt,
  validateVehicelNumber,
} from '@petroleum/utils';
import PropTypes from 'prop-types';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Button, Dropdown, InfoBanner, Input } from '../../atoms';
import { DateRangePicker } from '../../atoms/datePicker';
import { Drawer } from '../../atoms/drawer';
import { AddIcon } from '../../atoms/icons/iconSet4';
import { DeleteNotificationPopup } from '../deleteNotificationPopup';
import { TransactionDetailCard } from '../transactionDeatailCard';
import { add_view_credit_transaction_style } from './style';

export function AddViewCreditTransactionComponent(props) {
  const {
    className = '',
    credit_transaction_id = '',
    pumpTypeWithPriceMasterData = [],
    view = false,
    ...rest
  } = props;

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [changesMade, setChangesMade] = useState(false);
  const [alertOpen, setAlertOpen] = useState();

  const {
    creditCustomerState,
    clearCreditTransactionDrawerData,
    isIamValidToTransactionDetails,
    updateCreditTransactionData,
    updateTransactionDetailDrawerData,
  } = useCreditCustomer();

  const { creditTransaction } = creditCustomerState;

  const {
    transactionId,
    transactionType,
    transactionDate,
    nextDueDate,
    error,
    totalAmount,
    transactionDetails,
    transactionDeleteIndex,
    transactionDetailDrawerData,
  } = creditTransaction;

  // HANDLE TRANSACTION DEATILS DATA CAHNGE
  const handleChange = async (key, value, limit) => {
    if (limit) {
      if (value?.length > limit) {
        return;
      }
    }

    if (key === 'purchaseFuelTypeId') {
      const getPumpDataRes = await pumpTypeWithPriceMasterData.filter(
        (val) => val?.value === value,
      );
      updateTransactionDetailDrawerData(
        key,
        value,
        getPumpDataRes?.[0]?.price,
        getPumpDataRes?.[0]?.pumpNumber,
        getPumpDataRes?.[0]?.pumpName,
      );
    } else {
      updateTransactionDetailDrawerData(key, value);
    }

    if (transactionDeleteIndex > -1) {
      setChangesMade(true);
    }
  };

  const addTransactionDetails = () => {
    if (transactionType) {
      if (transactionDate) {
        if (transactionType === 1) {
          setDrawerOpen(true);
        } else {
          if (nextDueDate) {
            setDrawerOpen(true);
          } else {
            toast.error(
              'Select the next due date before proceeding to add the transaction details.',
            );
          }
        }
      } else {
        toast.error(
          'Select the transaction date before proceeding to add the transaction details.',
        );
      }
    } else {
      toast.error(
        'Select the transaction type before proceeding to add the transaction details.',
      );
    }
  };

  const onCancel = () => {
    clearCreditTransactionDrawerData();
    setDrawerOpen(false);
    setChangesMade(false);
  };

  const onUpsertTrasactionDetail = async () => {
    if (transactionDeleteIndex > -1 && !changesMade) {
      return toast.error('Make changes to update.');
    }
    const result = await isIamValidToTransactionDetails();
    if (result) {
      // Update transaction details
      if (transactionDeleteIndex > -1) {
        const transactionDetailsCopy = JSON.parse(
          JSON.stringify(transactionDetails),
        );

        if (transactionType === 1) {
          if (
            transactionDetailDrawerData?.vehicleNumber?.length === 0 ||
            (transactionDetailDrawerData?.vehicleNumber?.length > 0 &&
              validateVehicelNumber(transactionDetailDrawerData?.vehicleNumber))
          ) {
            transactionDetailsCopy[transactionDeleteIndex] =
              transactionDetailDrawerData;

            const totalAmountRes = await calculateTotalAmount(
              transactionDetailsCopy,
              'purchaseAmount',
            );
            updateCreditTransactionData(
              'transactionDetails',
              transactionDetailsCopy,
              totalAmountRes,
            );
            onCancel();
          } else {
            toast.error('Invalid vehicle number.');
          }
        } else if (transactionType === 2) {
          transactionDetailsCopy[transactionDeleteIndex] =
            transactionDetailDrawerData;
          updateCreditTransactionData(
            'transactionDetails',
            transactionDetailsCopy,
            transactionDetailDrawerData?.paymentAmount,
          );
          onCancel();
        }
      }
      // Add transaction details
      else {
        const transactionDetailsCopy = JSON.parse(
          JSON.stringify(transactionDetails),
        );
        if (transactionType === 1) {
          transactionDetailsCopy.push(transactionDetailDrawerData);

          const totalAmountRes = await calculateTotalAmount(
            transactionDetailsCopy,
            'purchaseAmount',
          );
          updateCreditTransactionData(
            'transactionDetails',
            transactionDetailsCopy,
            totalAmountRes,
          );
        } else if (transactionType === 2) {
          transactionDetailsCopy.push(transactionDetailDrawerData);
          updateCreditTransactionData(
            'transactionDetails',
            transactionDetailsCopy,
            transactionDetailsCopy?.[0]?.paymentAmount,
          );
        }
        onCancel();
      }
    }
  };

  const DeleteTransactionModalOpenFun = (indexVal) => {
    updateCreditTransactionData('transactionDeleteIndex', indexVal);
    setAlertOpen(true);
  };

  // Delete modal close function
  const onClose = () => {
    setAlertOpen(false);
    updateCreditTransactionData('transactionDeleteIndex', null);
  };

  // Delete transaction info function
  const deleteClick = async () => {
    if (
      transactionDeleteIndex > -1 &&
      transactionDeleteIndex < transactionDetails?.length
    ) {
      transactionDetails.splice(transactionDeleteIndex, 1);
    }
    onClose();
  };

  const onClickEdit = (indexVal, value) => {
    updateCreditTransactionData('transactionDeleteIndex', indexVal);
    updateCreditTransactionData('transactionDetailDrawerData', value);
    setDrawerOpen(true);
  };
  return (
    <Box
      sx={add_view_credit_transaction_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      {Array.isArray(creditTransactionType) &&
        creditTransactionType?.length > 1 && (
          <Box sx={add_view_credit_transaction_style?.boxSxx}>
            <Typography sx={add_view_credit_transaction_style.titileSx}>
              {' '}
              Choose Transaction Type
            </Typography>
            <Box sx={add_view_credit_transaction_style.suggestionSx}>
              {creditTransactionType &&
                creditTransactionType.map((val, i) => (
                  <Box
                    id={val?.value}
                    key={i}
                    sx={{
                      ...add_view_credit_transaction_style.boxSx,
                      fontSize: '12px',
                      borderColor:
                        transactionType === val?.value
                          ? 'orangeTints.600'
                          : 'grey.400',
                      backgroundColor:
                        transactionType === val?.value
                          ? 'orangeTints.50'
                          : 'common.white',
                      color:
                        transactionType === val?.value
                          ? 'orangeTints.600'
                          : 'common.black300',
                      fontWeight: 500,
                    }}
                    onClick={() =>
                      !credit_transaction_id
                        ? updateCreditTransactionData(
                            'transactionType',
                            val?.value,
                          )
                        : null
                    }
                  >
                    {val?.label}
                  </Box>
                ))}
            </Box>
            {!!error?.transactionType && (
              <Typography sx={{ mt: 0.5 }} variant="caption" color="error">
                {error?.transactionType}
              </Typography>
            )}
          </Box>
        )}
      <Typography sx={add_view_credit_transaction_style.titileSx}>
        Basic Info
      </Typography>
      <Grid container spacing={1.5} pb={2}>
        <Grid item xs={12} sm={12} md={12}>
          <Label isRequired>Transaction Date</Label>
          <Box sx={add_view_credit_transaction_style.date}>
            <DateRangePicker
              dateFormat="dd-MM-yyyy"
              startDate={transactionDate ? new Date(transactionDate) : ''}
              onChange={(value) =>
                updateCreditTransactionData('transactionDate', value)
              }
              maxDate={new Date()}
              showYearDropdown
              showMonthDropdown
              readOnly={credit_transaction_id}
            />
            {!!error?.transactionDate && (
              <Typography sx={{ mt: 0.5 }} variant="caption" color="error">
                {error?.transactionDate}
              </Typography>
            )}
          </Box>
        </Grid>

        {transactionType === 2 && (
          <Grid item xs={12} sm={12} md={12}>
            <Label isRequired>Next Due Date</Label>
            <Box sx={add_view_credit_transaction_style.date}>
              <DateRangePicker
                dateFormat="dd-MM-yyyy"
                startDate={nextDueDate ? new Date(nextDueDate) : ''}
                onChange={(value) =>
                  updateCreditTransactionData('nextDueDate', value)
                }
                minDate={new Date()}
                showYearDropdown
                showMonthDropdown
                readOnly={credit_transaction_id}
              />
              {!!error?.nextDueDate && (
                <Typography sx={{ mt: 0.5 }} variant="caption" color="error">
                  {error?.nextDueDate}
                </Typography>
              )}
            </Box>
          </Grid>
        )}
      </Grid>

      <Grid
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          display: 'flex',
          pb: 1,
        }}
      >
        <Typography sx={add_view_credit_transaction_style.titileSx}>
          Transaction Info{' '}
          {transactionType === 1 &&
            totalAmount > 0 &&
            transactionDetails?.length > 1 && (
              <span style={{ fontSize: '10px', fontWeight: 100 }}>
                {' '}
                {`(Total Amount: ${numberToRupeeFormat(totalAmount)})`}
              </span>
            )}
        </Typography>

        {!credit_transaction_id &&
          (transactionType === 1 ||
            (transactionType === 2 && transactionDetails?.length === 0)) && (
            <Button
              startIcon={<AddIcon width={16} height={16} />}
              buttonStyle={add_view_credit_transaction_style.cancelBtnSxx}
              onClick={() => addTransactionDetails()}
              size="small"
            >
              Add
            </Button>
          )}
      </Grid>
      <Box>
        {Array.isArray(transactionDetails) && transactionDetails?.length > 0
          ? transactionDetails.map((val, i) => (
              <TransactionDetailCard
                index={i}
                value={val}
                transactionType={transactionType}
                rootStyle={{
                  my: 1.5,
                  border: '2px solid',
                  borderColor: 'primary.lighter',
                  '&:hover': {
                    borderColor: 'primary.light',
                  },
                }}
                deleteTransactionModalOpenFun={DeleteTransactionModalOpenFun}
                onClickEdit={onClickEdit}
                isView={credit_transaction_id}
              />
            ))
          : null}
      </Box>

      {credit_transaction_id && (
        <Box my={2}>
          <InfoBanner
            message={`Cannot change anything in saved transaction!`}
          />
        </Box>
      )}

      <Drawer
        show={drawerOpen}
        header={
          transactionDeleteIndex > -1
            ? 'Edit Transaction Detail'
            : 'Add Transaction Detail'
        }
        drawerRightClose
        onCloseDrawer={() => onCancel()}
        headerStyle={{
          fontSize: '16px',
          fontWeight: 600,
          textAlign: 'left',
        }}
        rootStyle={add_view_credit_transaction_style.drawerSx}
        closeStyle={{
          height: '16px',
          width: '14px',
          mr: 0.8,
        }}
        childrenStyle={{ p: 1 }}
        footer={
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              onClick={() => onCancel()}
              // disabled={loading}
              buttonStyle={add_view_credit_transaction_style.cancelBtnSx}
            >
              Cancel
            </Button>
            <Button
              onClick={() => onUpsertTrasactionDetail()}
              // loading={loading}
              buttonStyle={add_view_credit_transaction_style.applyBtnSx}
              // disabled={
              //   transactionDeleteIndex > -1 && !changesMade ? true : false
              // }
            >
              {transactionDeleteIndex > -1 ? 'Update' : 'Save'}
            </Button>
          </Box>
        }
      >
        <Box py={0.5} px={1} pb={1}>
          <Grid container spacing={2}>
            {transactionType === 1 ? (
              <>
                <Grid item xs={6}>
                  <Label isRequired>Choose Pump</Label>
                  <Dropdown
                    selectOption={pumpTypeWithPriceMasterData}
                    datatestid="purchaseFuelTypeId"
                    value={transactionDetailDrawerData?.purchaseFuelTypeId}
                    onChange={(value) => {
                      handleChange('purchaseFuelTypeId', value?.target?.value);
                    }}
                    isError={
                      !!transactionDetailDrawerData?.error?.purchaseFuelTypeId
                    }
                    helperText={
                      transactionDetailDrawerData?.error?.purchaseFuelTypeId
                    }
                    disabled={credit_transaction_id}
                  />
                </Grid>

                <Grid item xs={6}>
                  <Label htmlFor="fuelPrice">{'Fuel Price'}</Label>
                  <Input
                    id="fuelPrice"
                    textFieldStyle={
                      add_view_credit_transaction_style.nameFieldSx
                    }
                    value={transactionDetailDrawerData?.fuelPrice}
                    fullWidth
                    disabled
                  />
                </Grid>

                <Grid item xs={6}>
                  <Label htmlFor="purchaseAmount" isRequired>
                    {'Amount'}
                  </Label>
                  <Input
                    id="purchaseAmount"
                    textFieldStyle={
                      add_view_credit_transaction_style.nameFieldSx
                    }
                    onChange={(e) => {
                      handleChange('purchaseAmount', e.target.value, 7);
                    }}
                    isError={
                      !!transactionDetailDrawerData?.error?.purchaseAmount
                    }
                    errorMessage={
                      transactionDetailDrawerData?.error?.purchaseAmount
                    }
                    value={transactionDetailDrawerData?.purchaseAmount}
                    fullWidth
                    disabled={credit_transaction_id}
                    type="number"
                  />
                </Grid>

                <Grid item xs={6}>
                  <Label htmlFor="purchaseFuelQuantity">{'Quantity'}</Label>
                  <Input
                    id="purchaseFuelQuantity"
                    textFieldStyle={
                      add_view_credit_transaction_style.nameFieldSx
                    }
                    value={transactionDetailDrawerData?.purchaseFuelQuantity}
                    fullWidth
                    disabled
                  />
                </Grid>

                <Grid item xs={12}>
                  <Label htmlFor="vehicleNumber">Vehicle Number</Label>
                  <Input
                    id="vehicleNumber"
                    textFieldStyle={
                      add_view_credit_transaction_style.nameFieldSx
                    }
                    onChange={(e) => {
                      handleChange('vehicleNumber', e.target.value, 10);
                    }}
                    value={transactionDetailDrawerData?.vehicleNumber}
                    fullWidth
                  />
                </Grid>
              </>
            ) : (
              <Grid item xs={6}>
                <Label htmlFor="paymentAmount" isRequired>
                  {'Amount'}
                </Label>
                <Input
                  id="paymentAmount"
                  textFieldStyle={add_view_credit_transaction_style.nameFieldSx}
                  onChange={(e) => {
                    handleChange('paymentAmount', e.target.value, 7);
                  }}
                  isError={!!transactionDetailDrawerData?.error?.paymentAmount}
                  errorMessage={
                    transactionDetailDrawerData?.error?.paymentAmount
                  }
                  value={transactionDetailDrawerData?.paymentAmount}
                  fullWidth
                  disabled={credit_transaction_id}
                  type="number"
                />
              </Grid>
            )}
          </Grid>
        </Box>
      </Drawer>

      <DeleteNotificationPopup
        open={alertOpen}
        subTitleStyle={{
          fontWeight: 500,
        }}
        loading={false}
        subTitle={`Are you sure, You want delete sheet info?`}
        acceptButtonName="Delete"
        declineButtonName="Cancel"
        notifyBtnStyletwo={{
          bgcolor: 'primary.lighter',
          color: 'primary.main',
          '&:hover': {
            bgcolor: 'primary.lighter',
          },
        }}
        notifyBtnStyle={{
          bgcolor: 'primary.main',
          color: 'common.white',
        }}
        onDecline={onClose}
        onAccpet={deleteClick}
      />
    </Box>
  );
}

AddViewCreditTransactionComponent.propTypes = {
  className: PropTypes.node,
  sx: PropTypes.object,
};
