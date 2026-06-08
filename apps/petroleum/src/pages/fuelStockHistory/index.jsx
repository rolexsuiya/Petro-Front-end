import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useFuelStockAudit } from '@petroleum/store/fuelStockAudit';
import { FuelStockAuditCardList } from '@petroleum/ui/components';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import { getCurrentDateOfMonth, getStartDateOfMonth } from '@petroleum/utils';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fuelStockHistoryScreen_style } from './style';

export default function FuelStockHistory(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  // GET BRANCH ID FROM PARAMS
  const { branch_id } = useParams();

  const {
    getFuelStockAuditData,
    fuelStockAuditState,
    clearFuelStockAuditPageData,
    getAvailableFuelTypeData,
  } = useFuelStockAudit();

  const { fromDate, toDate } = fuelStockAuditState;

  const initialCall = async () => {
    if (branch_id) {
      // GET FUEL STOCK HISTORY DATA
      let startDateOfMonth = fromDate
        ? fromDate
        : (getStartDateOfMonth('YYYY-MM-DD') ?? '');
      let currentDateOfMonthRes = toDate
        ? toDate
        : (getCurrentDateOfMonth('YYYY-MM-DD') ?? '');

      await getFuelStockAuditData(
        0,
        10,
        branch_id,
        startDateOfMonth,
        currentDateOfMonthRes ?? '',
        0,
        false,
      );
      await getAvailableFuelTypeData(branch_id);
    } else {
      navigate(petroleumRoutes?.fuelStock);
    }
  };

  const backToFnc = () => {
    clearFuelStockAuditPageData();
    navigate(-1);
  };

  // GET INITIAL DATA
  useEffect(() => {
    initialCall();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={fuelStockHistoryScreen_style.boxRootSx}>
        <Screenlayout
          title="Fuel Stock History"
          className={`class ${className}`}
          backRequired
          backRouteFnc={backToFnc}
          notshowFooter={true}
        >
          <FuelStockAuditCardList branch_id={branch_id} />
        </Screenlayout>
      </Box>
    </Box>
  );
}
