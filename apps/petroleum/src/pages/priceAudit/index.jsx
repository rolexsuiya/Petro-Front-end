import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { useMaster } from '@petroleum/store/master';
import { usePriceAudit } from '@petroleum/store/priceAudit';
import { PriceAuditCardList } from '@petroleum/ui/components';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import { getCurrentDateOfMonth, getStartDateOfMonth } from '@petroleum/utils';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { priceAuditScreenStyle } from './style';

export default function PriceAudit(props) {
  const { className = '', ...rest } = props;
  const navigate = useNavigate();

  // GET LOCATION ID FROM PARAMS
  const { location_id } = useParams();

  const {
    clearPriceAuditData,
    getLocationDataById,
    getPriceAuditData,
    priceAuditState,
  } = usePriceAudit();

  const { getPumpTypeMasterData } = useMaster();

  const { fromDate, toDate } = priceAuditState;

  const initialCall = async () => {
    if (location_id) {
      await clearPriceAuditData();
      await getPumpTypeMasterData('listFilter', 'shortName');

      let startDateOfMonth = fromDate
        ? fromDate
        : (getStartDateOfMonth('YYYY-MM-DD') ?? '');
      let currentDateOfMonthRes = toDate
        ? toDate
        : (getCurrentDateOfMonth('YYYY-MM-DD') ?? '');

      // GET EMPLOYEE DATA
      const resCode = await getLocationDataById(location_id);
      if (resCode === 200) {
        await getPriceAuditData(
          0,
          10,
          location_id,
          startDateOfMonth,
          currentDateOfMonthRes ?? '',
          0,
          false,
        );
      }
    } else {
      navigate(petroleumRoutes?.home);
    }
  };

  const backToFnc = () => {
    clearPriceAuditData();
    navigate(-1);
  };

  // GET INITIAL DATA
  useEffect(() => {
    initialCall();
  }, []);

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={priceAuditScreenStyle.boxRootSx}>
        <Screenlayout
          title="Price Audit Log"
          className={`class ${className}`}
          backRequired
          backRouteFnc={backToFnc}
          notshowFooter={true}
        >
          <PriceAuditCardList location_id={location_id} />
        </Screenlayout>
      </Box>
    </Box>
  );
}
