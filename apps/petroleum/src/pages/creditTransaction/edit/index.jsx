import { Box } from '@mui/material';
import { useCreditCustomer } from '@petroleum/store/creditCustomer';
import { useMaster } from '@petroleum/store/master';
import { ApprovalIcon, Button } from '@petroleum/ui/atoms';
import { AddViewCreditTransactionComponent } from '@petroleum/ui/components/addViewCreditTransaction';
import { DeleteNotificationPopup } from '@petroleum/ui/components/deleteNotificationPopup';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import { localStorageKeys, parseJwt } from '@petroleum/utils';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';
import { add_view_credit_transaction_style } from './style';

export default function AddViewCreditTransaction(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const [alertOpen, setAlertOpen] = useState();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  // GET CREDIT CUSTOMER & CREDIT TRANSACTION ID FROM PARAMS
  const { credit_customer_id, credit_transaction_id } = useParams();

  const {
    loading,
    submitLoading,
    clearCreditTransactionDetail,
    isIamValidToSaveAndUpdate,
    upsertCreditTransaction,
    getTransactionDataById,
    creditCustomerState,
  } = useCreditCustomer();

  const { creditTransaction } = creditCustomerState;
  const { transactionDetails } = creditTransaction;

  const { getPumpTypeWithPriceMasterData, masterState } = useMaster();
  const { pumpTypeWithPriceMasterData } = masterState;

  // CANCEL CREDIT TRANSACTION UPSERT
  const backToFnc = () => {
    clearCreditTransactionDetail();
    navigate(`/creditCustomer/${credit_customer_id}/creditTransaction`);
  };

  const buttonFnc = () => {
    backToFnc();
  };

  const cancelFnc = () => {
    backToFnc();
  };

  // CREDIT TRANSACTION UPSERT
  const onUpsertTransaction = async () => {
    const result = isIamValidToSaveAndUpdate();
    if (result) {
      if (Array.isArray(transactionDetails) && transactionDetails?.length > 0) {
        setAlertOpen(true);
      } else {
        toast.error('Add at least one transaction to proceed.');
      }
    }
  };

  // Delete modal close function
  const onClose = () => {
    setAlertOpen(false);
  };

  // Save transaction
  const saveTransactionClick = async () => {
    const resCode = await upsertCreditTransaction(credit_customer_id);
    if (resCode === 200) {
      setAlertOpen(false);
      backToFnc();
    }
  };

  const getInitialData = async () => {
    await getTransactionDataById(credit_transaction_id);
  };

  const initialCall = async () => {
    await getPumpTypeWithPriceMasterData();
    if (credit_transaction_id && credit_transaction_id?.length > 0) {
      await getInitialData();
    } else {
      clearCreditTransactionDetail();
    }
  };

  // GET CREDIT TRANSACTION DATA
  useEffect(() => {
    initialCall();
  }, []);

  return (
    <Box
      sx={add_view_credit_transaction_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={add_view_credit_transaction_style.boxRootSx}>
        <Screenlayout
          title={
            credit_transaction_id
              ? 'View Credit Transaction'
              : 'Add Credit Transaction'
          }
          backRequired
          backRouteFnc={backToFnc}
          icon={'clear'}
          buttonName={'Clear'}
          buttonFnc={buttonFnc}
          buttonRequired={!credit_transaction_id}
          footer={
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                buttonStyle={add_view_credit_transaction_style.cancelBtnSx}
                onClick={() => cancelFnc()}
                disabled={submitLoading === true ? true : false}
              >
                Cancel
              </Button>

              <Button
                buttonStyle={add_view_credit_transaction_style.applyBtnSx}
                onClick={() => onUpsertTransaction()}
                disabled={submitLoading === true ? true : false}
                loading={loading}
              >
                Save
              </Button>
            </Box>
          }
          notshowFooter={credit_transaction_id}
        >
          <AddViewCreditTransactionComponent
            view={credit_transaction_id}
            pumpTypeWithPriceMasterData={pumpTypeWithPriceMasterData}
            credit_transaction_id={credit_transaction_id}
          />

          <DeleteNotificationPopup
            open={alertOpen}
            subTitleStyle={{
              fontWeight: 500,
            }}
            loading={submitLoading}
            subTitle={`Are you sure, You want save this transaction?`}
            acceptButtonName="Yes, Save"
            declineButtonName="No, Cancel"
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
            onAccpet={saveTransactionClick}
            icon={<ApprovalIcon />}
          />
        </Screenlayout>
      </Box>
    </Box>
  );
}
