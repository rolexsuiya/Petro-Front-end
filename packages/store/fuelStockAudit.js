/* eslint-disable no-unused-vars */
import { log } from '@petroleum/logger';
import {
  covertToUtcDateFromDate,
  covertToUtcDateToDate,
  queryClient,
} from '@petroleum/utils';
import { toast } from 'react-hot-toast';
import { create } from 'zustand';

export const constructAvailableFuelTypeData = (data) => {
  var resultData = [];
  resultData = [
    {
      value: 0,
      label: 'All',
    },
  ];
  data.map((val) => {
    resultData.push({
      value: val?.id ?? '',
      label: val?.shortName ?? '',
    });
  });
  return resultData;
};

export const useFuelStockAudit = create((set, get) => ({
  fuelStockAuditState: {
    fromDate: '',
    toDate: '',
    offset: 0,
    limit: 10,
    fuelTypeId: 0,
    availableFuelTypeData: [],
    fuelStockAuditData: [],
    totalFuelStockAuditDataCount: 0,
  },
  loading: null,
  error: null,

  clearFuelStockAuditPageData: () => {
    const { fuelStockAuditState } = get();
    set({
      fuelStockAuditState: {
        ...fuelStockAuditState,
        fromDate: '',
        toDate: '',
        offset: 0,
        limit: 10,
        fuelTypeId: 0,
        fuelStockAuditData: [],
        totalFuelStockAuditDataCount: 0,
      },
    });
  },

  updateFuelStockAuditData: (key, value) => {
    const { fuelStockAuditState } = get();
    set({
      fuelStockAuditState: {
        ...fuelStockAuditState,
        [key]: value,
      },
    });
  },

  getFuelStockAuditData: async (
    offset,
    limit,
    branchId,
    fromDate,
    toDate,
    fuelTypeId,
    isScroll,
  ) => {
    try {
      const { fuelStockAuditState } = get();
      const { fuelStockAuditData } = fuelStockAuditState;

      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/fuelStock/getAllFuelStockAudit',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          branchId: branchId ?? '',
          fromDate: covertToUtcDateFromDate(fromDate) ?? '',
          toDate: covertToUtcDateToDate(toDate) ?? '',
          fuelTypeId: fuelTypeId ?? 0,
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          fuelStockAuditState: {
            ...fuelStockAuditState,
            fuelStockAuditData: isScroll
              ? [...fuelStockAuditData, ...data?.fuelStockAuditData]
              : (data?.fuelStockAuditData ?? []),
            totalFuelStockAuditDataCount: data?.count ?? 0,
            offset: offset ?? 0,
            limit: limit ?? 10,
            fromDate: fromDate ?? '',
            toDate: toDate ?? '',
            fuelTypeId: fuelTypeId ?? 0,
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

  getAvailableFuelTypeData: async (branchId) => {
    try {
      const { fuelStockAuditState } = get();

      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/fuelStock/getAvailableFuelType',
        'post',
        {
          branchId: branchId ?? '',
        },
      ]);

      if (status?.code === 200) {
        const constructData =
          Array.isArray(data?.availableFuelTypeData) &&
          data?.availableFuelTypeData?.length > 1
            ? constructAvailableFuelTypeData(data?.availableFuelTypeData)
            : [];
        set({
          fuelStockAuditState: {
            ...fuelStockAuditState,
            availableFuelTypeData: constructData,
          },
        });
      }
      return status?.code;
    } catch (error) {
      log('error', error);
      return toast.error(
        error?.response?.data?.status?.message ??
          error?.message ??
          'Something went wrong please try again!',
      );
    }
  },
}));
