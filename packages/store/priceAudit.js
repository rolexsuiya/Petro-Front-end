import { log } from '@petroleum/logger';
import {
  getDateFormat,
  getDateFormatForEnd,
  queryClient,
} from '@petroleum/utils';
import toast from 'react-hot-toast';
import { create } from 'zustand';

export const usePriceAudit = create((set, get) => ({
  priceAuditState: {
    offset: 0,
    limit: 10,
    fromDate: '',
    toDate: '',
    fuelTypeId: 0,
    locationData: {},
    priceAuditData: [],
    totalPriceAuditDataCount: 0,
  },
  loading: null,
  error: null,

  updatePriceAuditData: (key, value) => {
    const { priceAuditState } = get();
    set({
      priceAuditState: {
        ...priceAuditState,
        [key]: value,
      },
    });
  },

  clearPriceAuditData: () => {
    const { priceAuditState } = get();
    set({
      priceAuditState: {
        ...priceAuditState,
        offset: 0,
        limit: 10,
        fromDate: '',
        toDate: '',
        fuelTypeId: 0,
        locationData: {},
        priceAuditData: [],
        totalPriceAuditDataCount: 0,
      },
    });
  },

  getPriceAuditData: async (
    offset,
    limit,
    locationId,
    fromDate,
    toDate,
    fuelTypeId,
    isScroll,
  ) => {
    try {
      const { priceAuditState } = get();
      const { priceAuditData } = priceAuditState;

      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/price/priceAudit',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          locationId: locationId ?? '',
          startDate: fromDate
            ? getDateFormat(fromDate, 'YYYY-MM-DD HH:mm:ss.SSSZ')
            : '',
          endDate: toDate
            ? getDateFormatForEnd(toDate, 'YYYY-MM-DD HH:mm:ss.SSSZ')
            : '',
          fuelTypeId: fuelTypeId ?? 0,
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          priceAuditState: {
            ...priceAuditState,
            priceAuditData: isScroll
              ? [...priceAuditData, ...data?.priceAuditData]
              : (data?.priceAuditData ?? []),
            totalPriceAuditDataCount: data?.count ?? 0,
            offset: offset ?? 0,
            limit: limit ?? 10,
            fromDate: fromDate ?? '',
            toDate: toDate ?? '',
            fuelTypeId: fuelTypeId ?? 0,
          },
        });
      } else {
        set({
          loading: false,
          priceAuditState: {
            ...priceAuditState,
            priceAuditData: [],
            totalPriceAuditDataCount: 0,
            offset: offset ?? 0,
            limit: limit ?? 10,
            fromDate: fromDate ?? '',
            toDate: toDate ?? '',
            fuelTypeId: fuelTypeId ?? 0,
          },
        });
      }
      return status?.code;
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

  getLocationDataById: async (locationId) => {
    try {
      const { priceAuditState } = get();

      set({ loading: true });

      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/location/getLocationById',
        'post',
        {
          locationId: locationId ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          priceAuditState: {
            ...priceAuditState,
            locationData: data?.locationData ?? {},
          },
        });
      } else {
        set({ loading: false });
      }
      return status?.code;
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
}));
