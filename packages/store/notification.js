/* eslint-disable no-unused-vars */
import { log } from '@petroleum/logger';
import { queryClient } from '@petroleum/utils';
import { toast } from 'react-hot-toast';
import create from 'zustand';

export const useNotification = create((set, get) => ({
  notificationState: {
    offset: 0,
    limit: 50,
    notificationData: [],
    totalNotificationDataCount: 0,
  },
  loading: null,
  error: null,

  // GET NOTIFICATION API CALL
  getNotification: async (offset, limit, isScroll) => {
    try {
      const { notificationState } = get();
      const { notificationData } = notificationState;

      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/notifications/getAll',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 50,
        },
      ]);

      if (status?.code === 200) {
        set({
          loading: false,
          notificationState: {
            ...notificationState,
            offset: offset ?? 0,
            limit: limit ?? 10,
            notificationData: isScroll
              ? [...notificationData, ...data?.notificationData]
              : (data?.notificationData ?? []),
            totalNotificationDataCount: data?.count ?? 0,
          },
        });
      } else {
        set({ loading: false });
      }
    } catch (error) {
      set({ loading: false });
      log('error', error);
      return toast.error(
        error?.response?.data?.status?.message ??
          error?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  // NOTIFICATION SOFT DELETE API CALL
  softDeleteNotification: async (notificationId) => {
    try {
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status } = await queryClient.fetchQuery([
        '/notifications/statusUpdate',
        'post',
        { notificationId: notificationId },
      ]);
      set({ loading: false });
    } catch (error) {
      log('error', error);
      set({ loading: false });
      return toast.error('Something went wrong please try again!');
    }
  },

  // NOTIFICATION UNDO API CALL
  notificationUndo: async (notification_id) => {
    try {
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status } = await queryClient.fetchQuery([
        '/notifications/deleteOrUndo',
        'post',
        { notificationId: notification_id, type: 'undo' },
      ]);
      set({ loading: false });
      return status;
    } catch (error) {
      log('error', error);
      set({ loading: false });
      return toast.error('Something went wrong please try again!');
    }
  },

  // NOTIFICATION DELETE API CALL
  notificationDelete: async (notification_id) => {
    try {
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status } = await queryClient.fetchQuery([
        '/notifications/deleteOrUndo',
        'post',
        { notificationId: notification_id, type: 'delete' },
      ]);
      set({ loading: false });
      return status;
    } catch (error) {
      log('error', error);
      set({ loading: false });
      return toast.error('Something went wrong please try again!');
    }
  },
}));
