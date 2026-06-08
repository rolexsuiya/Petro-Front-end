import { Box } from '@mui/material';
import { useNotification } from '@petroleum/store/notification';
import { diffYMDHMS, isHttpURL } from '@petroleum/utils';
import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDate } from '../../../dayjs';
import { NotificationEmptyState } from '../../atoms';
import { EmptyState } from '../emptyState';
import { LoadMoreComponent } from '../loadMoreComponent';
import { NotificationCard } from '../notificationCard';
import { SkeletonCard } from '../skeletonCard';
import { notificationCardList_style } from './style';

function NotificationCardList(props) {
  const { className = '', rootStyle = {}, editClick, ...rest } = props;
  const navigate = useNavigate();

  const {
    getNotification,
    notificationState,
    softDeleteNotification,
    notificationDelete,
    notificationUndo,
    loading,
  } = useNotification();

  const { offset, limit, notificationData, totalNotificationDataCount } =
    notificationState;

  const onShowMoreClick = async () => {
    await getNotification(offset + 1, limit ?? 50, true);
  };

  const redirectFnc = async (url, data) => {
    if (data?.isRead === false) {
      softDeleteNotification(data?.id);
    }

    if (isHttpURL(url)) {
      window.open(url, '_blank');
    } else {
      navigate(url);
    }
  };

  const notificationDeleteFun = async (notificationId) => {
    const res = await notificationDelete(notificationId);
    if (res?.code === 200) {
      await getNotification(offset ?? 0, limit ?? 50, false);
      return res;
    }
  };
  const notificationUndoFun = async (notificationId) => {
    const res = await notificationUndo(notificationId);
    if (res?.code === 200) {
      await getNotification(offset ?? 0, limit ?? 50, false);
    }
  };

  const initialAPICall = async () => {
    if (notificationData?.length === 0) {
      // GET NOTIFICATION DATA
      await getNotification(0, 50, false);
    }
  };

  useEffect(() => {
    initialAPICall();
  }, []);

  return (
    <Box
      sx={{
        ...notificationCardList_style.rootSx,
        ...rootStyle,
      }}
      className={`${className}`}
      {...rest}
    >
      {/* Skeleton Loader */}
      <Box sx={notificationCardList_style.reportBoxSX}>
        {loading &&
          Array(5)
            .fill(1)
            .map((i) => <SkeletonCard key={i} isCardDetailsRequired={false} />)}
      </Box>

      {loading === false &&
        loading !== null &&
        Array.isArray(notificationData) &&
        notificationData?.length > 0 && (
          <Box>
            {/* {totalNotificationDataCount && (
              <Typography
                sx={{
                  fontWeight: '400',
                  lineHeight: 1.5,
                  color: 'text.secondary',
                  fontSize: '12px',
                  pb: 1,
                  pl: 0.5,
                }}
              >
                {totalNotificationDataCount > 1
                  ? `${totalNotificationDataCount} notifications`
                  : `${totalNotificationDataCount} notification`}
              </Typography>
            )} */}
            {notificationData.map((data, i) => (
              <Box key={i}>
                <NotificationCard
                  key={i}
                  contentMessage={JSON.parse(data?.content)?.message ?? ''}
                  notificationTime={diffYMDHMS(getDate(data?.updatedAt))}
                  redirectFnc={redirectFnc}
                  notificationDeleteFun={notificationDeleteFun}
                  notificationUndoFun={notificationUndoFun}
                  data={data}
                  isRead={data?.isRead}
                  url={JSON.parse(data?.content)?.actionUrl ?? ''}
                />
              </Box>
            ))}

            {totalNotificationDataCount > 0 &&
            totalNotificationDataCount > notificationData?.length ? (
              <LoadMoreComponent
                label="Show more notifiations..."
                onShowMoreClick={onShowMoreClick}
                loading={loading}
              />
            ) : (
              <></>
            )}
          </Box>
        )}

      {loading === false &&
        loading !== null &&
        Array.isArray(notificationData) &&
        notificationData?.length === 0 && (
          <EmptyState
            IconRequired={<NotificationEmptyState />}
            emptyStateStyle={{ mt: 2 }}
            mainHead="No notifications were found."
          />
        )}
    </Box>
  );
}

NotificationCardList.propTypes = {
  className: PropTypes.string,
  rootStyle: PropTypes.object,
};

export { NotificationCardList };

