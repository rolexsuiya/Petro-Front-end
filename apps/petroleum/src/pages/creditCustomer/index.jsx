import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useCreditCustomer } from '@petroleum/store/creditCustomer';
import { useMaster } from '@petroleum/store/master';
import { CreditCustomerCardList } from '@petroleum/ui/components/creditCustomerCardList';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { creditCustomerScreen_style } from './style';

export default function CreditCustomer(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const { getCreditCustomerData } = useCreditCustomer();

  const { getCreditCustomerStatusMasterData } = useMaster();

  const addCreditCustomer = async () => {
    navigate(petroleumRoutes?.addCreditCustomer);
  };

  // EDIT CREDIT CUSTOMER FUNCTION
  const editClick = (creditCustomerId) => {
    navigate(`/edit/creditCustomer/${creditCustomerId}`);
  };

  const backToFnc = () => {
    navigate(petroleumRoutes?.home);
  };

  const initialCall = async () => {
    // GET CREDIT CUSTOMER STATUS DATA
    await getCreditCustomerStatusMasterData();

    await getCreditCustomerData(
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
      1,
      false,
    );
  };

  // GET INITIAL DATA
  useEffect(() => {
    initialCall();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={creditCustomerScreen_style.boxRootSx}>
        <Screenlayout
          title="Credit Customer"
          className={`class ${className}`}
          backRequired
          backRouteFnc={backToFnc}
          notshowFooter={true}
          buttonName={'Add'}
          buttonFnc={addCreditCustomer}
          buttonRequired={
            checkRolePermission(
              'superAdmin_admin_locationManager_branchManager',
              authTokenData?.roles,
            )
              ? true
              : false
          }
        >
          <CreditCustomerCardList editClick={editClick} />
        </Screenlayout>
      </Box>
    </Box>
  );
}
