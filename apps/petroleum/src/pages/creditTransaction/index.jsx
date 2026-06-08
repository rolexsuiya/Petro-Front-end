import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useCreditCustomer } from '@petroleum/store/creditCustomer';
import { CreditTransactionCardList } from '@petroleum/ui/components';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  getCurrentDateOfMonth,
  getStartDateOfMonth,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { creditTransactionScreen_style } from './style';

export default function CreditTransaction(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  // GET CREDIT CUSTOMER ID FROM PARAMS
  const { credit_customer_id } = useParams();

  const {
    clearCreditTransactionListData,
    getCreditCustomerDataById,
    getCreditTransactionData,
  } = useCreditCustomer();

  // GO TO CREDIT TRANSACTION ADD PAGE
  const addCreditTransaction = async () => {
    navigate(`/creditCustomer/${credit_customer_id}/add/creditTransaction`);
  };

  // GO TO CREDIT TRANSACTION EDIT PAGE
  const editClick = (creditTransactionId) => {
    navigate(
      `/creditCustomer/${credit_customer_id}/add/creditTransaction/${creditTransactionId}`,
    );
  };

  const initialCall = async () => {
    await clearCreditTransactionListData();
    if (credit_customer_id) {
      // GET CREDIT CUSTOMER DATA
      await getCreditCustomerDataById(credit_customer_id);

      // GET CREDIT TRANSACTION STATS DATA
      let startDateOfMonth = getStartDateOfMonth('YYYY-MM-DD') ?? '';
      let currentDateOfMonthRes = getCurrentDateOfMonth('YYYY-MM-DD') ?? '';

      await getCreditTransactionData(
        0,
        10,
        credit_customer_id,
        0,
        startDateOfMonth,
        currentDateOfMonthRes ?? '',
        false,
      );
    } else {
      navigate(petroleumRoutes?.home);
    }
  };

  const backToFnc = () => {
    navigate(petroleumRoutes?.creditCustomer);
  };

  // GET INITIAL DATA
  useEffect(() => {
    initialCall();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={creditTransactionScreen_style.boxRootSx}>
        <Screenlayout
          title="Credit Customer Transaction"
          className={`class ${className}`}
          backRequired
          backRouteFnc={backToFnc}
          notshowFooter={true}
          buttonName={'Add'}
          buttonFnc={addCreditTransaction}
          buttonRequired={
            checkRolePermission(
              'superAdmin_admin_locationManager_branchManager',
              authTokenData?.roles,
            )
              ? true
              : false
          }
        >
          <CreditTransactionCardList
            editClick={editClick}
            credit_customer_id={credit_customer_id}
          />
        </Screenlayout>
      </Box>
    </Box>
  );
}
