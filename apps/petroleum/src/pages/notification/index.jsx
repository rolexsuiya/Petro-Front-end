import { Box } from '@mui/material';
import { petroleumRoutes } from '@petroleum/routes';
import { NotificationCardList } from '@petroleum/ui/components';
import { Screenlayout } from '@petroleum/ui/components/screenLayout';
import { notification_style } from './style';
import { useNotification } from '@petroleum/store/notification';

export default function Notification(props) {
  const { className = '', ...rest } = props;

  const { notificationState, loading } = useNotification();
  const { notificationData } = notificationState;

  return (
    <Box className={`${className}`} {...rest}>
      <Box sx={notification_style.boxRootSx}>
        <Screenlayout
          title="Notification"
          className={`class ${className}`}
          backRequired
          backRoute={petroleumRoutes?.home}
          notshowFooter={true}
          masterchildStyle={
            loading === false &&
            loading !== null &&
            Array.isArray(notificationData) &&
            notificationData?.length === 0 && {
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
              height: '93vh',
              pt: 0,
            }
          }
        >
          <NotificationCardList />
        </Screenlayout>
      </Box>
    </Box>
  );
}
