import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useContract } from '@petroleum/store/contract';
import { useMaster } from '@petroleum/store/master';
import { Button } from '@petroleum/ui/atoms';
import { AddViewContractComponent } from '@petroleum/ui/components/addViewContract';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { add_view_contract_style } from './style';

export default function AddViewContract(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  // GET CONTRACT ID FROM PARAMS
  const { contract_id } = useParams();

  const {
    upsertLoading,
    clearEditContractData,
    isIamValidToSave,
    upsertContract,
    getContractDataById,
  } = useContract();

  const { getCompanyMasterData, masterState } = useMaster();
  const { companyMasterData } = masterState;

  // CANCEL CONTRACT UPSERT
  const backToContract = () => {
    clearEditContractData();
    navigate(petroleumRoutes?.contract);
  };

  // CONTRACT UPSERT
  const onUpsertContract = async () => {
    const result = isIamValidToSave();
    if (result) {
      const resCode = await upsertContract();
      if (resCode === 200) {
        clearEditContractData();
        navigate(petroleumRoutes?.contract);
      }
    }
  };

  const getInitialData = async () => {
    await getContractDataById(contract_id);
  };

  // GET CONTRACT DATA
  useEffect(() => {
    getCompanyMasterData();
    if (contract_id && contract_id?.length > 0) {
      getInitialData();
    }
  }, []);

  return (
    <Box
      sx={add_view_contract_style.rootSx}
      className={`${className}`}
      {...rest}
    >
      <Box sx={add_view_contract_style.boxRootSx}>
        <Screenlayout
          title={contract_id ? 'View Contract' : 'Add Contract'}
          footer={
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button
                onClick={() => backToContract()}
                buttonStyle={add_view_contract_style.buttonSx}
                disabled={upsertLoading}
              >
                {contract_id ? 'Close' : 'Cancel'}
              </Button>
              {!contract_id && (
                <Button
                  buttonStyle={add_view_contract_style.applyBtnSx}
                  onClick={() => onUpsertContract()}
                  loading={upsertLoading}
                >
                  Save
                </Button>
              )}
            </Box>
          }
        >
          <AddViewContractComponent
            companyMasterData={companyMasterData}
            isView={contract_id ? true : false}
          />
        </Screenlayout>
      </Box>
    </Box>
  );
}
