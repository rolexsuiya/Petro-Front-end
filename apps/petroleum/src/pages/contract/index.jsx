import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useContract } from '@petroleum/store/contract';
import { ContractCardList } from '@petroleum/ui/components/contractCardList';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import {
  checkRolePermission,
  localStorageKeys,
  parseJwt,
} from '@petroleum/utils';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { contract_style } from './style';

export default function Contract(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  const authToken = localStorage.getItem(localStorageKeys.authToken);
  const authTokenData = parseJwt(authToken);

  const { getContractData, contractState, loading } = useContract();
  const { contractData, filterCompanyId } = contractState;

  const addContract = async () => {
    navigate(petroleumRoutes?.addContract);
  };

  // EDIT CONTRACT FUNCTION
  const editClick = (contractId) => {
    navigate(`/contract/${contractId}`);
  };

  // GET PROFILE DATA
  useEffect(() => {
    getContractData(
      0,
      10,
      '',
      checkRolePermission('superAdmin', authTokenData?.roles) && filterCompanyId
        ? filterCompanyId
        : authTokenData?.companyId,
      false,
    );
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={contract_style.boxRootSx}>
        <Screenlayout
          title="Contract"
          className={`class ${className}`}
          backRequired
          backRoute={petroleumRoutes?.home}
          notshowFooter={true}
          buttonName={'Add'}
          buttonFnc={addContract}
          buttonRequired={
            checkRolePermission('superAdmin', authTokenData?.roles)
              ? true
              : false
          }
          masterchildStyle={
            loading === false &&
            loading !== null &&
            Array.isArray(contractData) &&
            contractData?.length === 0 && {
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
              height: '71.4vh',
              pt: 0,
            }
          }
        >
          <ContractCardList editClick={editClick} />
        </Screenlayout>
      </Box>
    </Box>
  );
}
