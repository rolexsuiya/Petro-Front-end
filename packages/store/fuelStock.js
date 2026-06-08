/* eslint-disable no-unused-vars */
import { envConfig } from '@petroleum/config';
import { log } from '@petroleum/logger';
import {
  checkRolePermission,
  httpRequest,
  queryClient,
} from '@petroleum/utils';
import { toast } from 'react-hot-toast';
import { create } from 'zustand';

export const useFuelStock = create((set, get) => ({
  fuelStockState: {
    offset: 0,
    limit: 10,
    search: '',
    dummyFilterCompanyId: '',
    filterCompanyId: '',
    dummyFilterLocationId: '',
    filterLocationId: '',
    dummyFilterBranchId: '',
    filterBranchId: '',
    fuelStockData: [],
    totalFuelStockDataCount: 0,
    availableFuelTypeData: [],
    maximumAndAvailableFuelData: [],
    companyId: '',
    locationId: '',
    branchId: '',
    fuelTypeId: '',
    stockIn: '',
    available: '',
    capacity: '',
    amount: '',
    vehicleNumber: '',
    remarks: '',
    error: {
      companyId: '',
      locationId: '',
      branchId: '',
      fuelTypeId: '',
      stockIn: '',
      amount: '',
      vehicleNumber: '',
      remarks: '',
    },
  },
  loading: null,
  upsertLoading: null,
  error: null,

  updateFuelStockData: (key, value) => {
    const { fuelStockState } = get();
    const { maximumAndAvailableFuelData, error } = fuelStockState;
    if (key === 'companyId') {
      set({
        fuelStockState: {
          ...fuelStockState,
          [key]: value,
          locationId: '',
          branchId: '',
          availableFuelTypeData: [],
          maximumAndAvailableFuelData: [],
          error: {
            ...error,
            [key]: '',
          },
        },
      });
    } else if (key === 'locationId') {
      set({
        fuelStockState: {
          ...fuelStockState,
          [key]: value,
          branchId: '',
          availableFuelTypeData: [],
          maximumAndAvailableFuelData: [],
          error: {
            ...error,
            [key]: '',
          },
        },
      });
    } else if (key === 'branchId') {
      set({
        fuelStockState: {
          ...fuelStockState,
          [key]: value,
          availableFuelTypeData: [],
          maximumAndAvailableFuelData: [],
          error: {
            ...error,
            [key]: '',
          },
        },
      });
    } else if (key === 'fuelTypeId') {
      let availableData =
        value === 1
          ? maximumAndAvailableFuelData?.[0]?.availablePetrolQuantity
          : value === 2
            ? maximumAndAvailableFuelData?.[0]?.availableSpeedPetrolQuantity
            : value === 3
              ? maximumAndAvailableFuelData?.[0]?.availableDieselQuantity
              : value === 4
                ? maximumAndAvailableFuelData?.[0]?.availableLpgGasQuantity
                : value === 5
                  ? maximumAndAvailableFuelData?.[0]?.availableCngGasQuantity
                  : value === 6
                    ? maximumAndAvailableFuelData?.[0]?.availableOilQuantity
                    : 0;

      let capacityData =
        value === 1
          ? maximumAndAvailableFuelData?.[0]?.petrolTankMaximumCapacity
          : value === 2
            ? maximumAndAvailableFuelData?.[0]?.speedPetrolTankMaximumCapacity
            : value === 3
              ? maximumAndAvailableFuelData?.[0]?.dieselTankMaximumCapacity
              : value === 4
                ? maximumAndAvailableFuelData?.[0]?.lpgGasTankMaximumCapacity
                : value === 5
                  ? maximumAndAvailableFuelData?.[0]?.cngGasTankMaximumCapacity
                  : value === 6
                    ? maximumAndAvailableFuelData?.[0]?.oilTankMaximumCapacity
                    : 0;

      set({
        fuelStockState: {
          ...fuelStockState,
          [key]: value,
          available: availableData,
          capacity: capacityData,
          error: {
            ...error,
            [key]: '',
          },
        },
      });
    } else if (key === 'stockIn') {
      set({
        fuelStockState: {
          ...fuelStockState,
          [key]: value,

          error: {
            ...error,
            [key]: '',
          },
        },
      });
    } else {
      set({
        fuelStockState: {
          ...fuelStockState,
          [key]: value,
        },
      });
    }
  },

  updateFuelStockDummyFilterData: () => {
    const { fuelStockState } = get();
    set({
      fuelStockState: {
        ...fuelStockState,
        dummyFilterCompanyId: '',
        dummyFilterLocationId: '',
        dummyFilterBranchId: '',
      },
    });
  },

  clearEditFuelStockData: () => {
    const { fuelStockState } = get();
    set({
      fuelStockState: {
        ...fuelStockState,
        availableFuelTypeData: [],
        maximumAndAvailableFuelData: [],
        companyId: '',
        locationId: '',
        branchId: '',
        fuelTypeId: '',
        stockIn: '',
        available: '',
        capacity: '',
        amount: '',
        vehicleNumber: '',
        remarks: '',
        error: {
          companyId: '',
          locationId: '',
          branchId: '',
          fuelTypeId: '',
          stockIn: '',
          amount: '',
          vehicleNumber: '',
          remarks: '',
        },
      },
    });
  },

  updateFuelStockError: (value) => {
    const { fuelStockState } = get();
    set({
      fuelStockState: {
        ...fuelStockState,
        error: value,
      },
    });
  },

  isIamValidToSave: (roleData) => {
    const { fuelStockState, updateFuelStockError } = get();

    const fuelStockStateCopy = JSON.parse(JSON.stringify(fuelStockState));

    let isValid = true;
    const error = fuelStockStateCopy?.error;

    if (checkRolePermission('superAdmin', roleData)) {
      // Checking company
      if (!fuelStockState?.companyId) {
        isValid = false;
        error.companyId = 'Select company';
      } else {
        error.companyId = '';
      }
    }

    if (checkRolePermission('superAdmin_admin', roleData)) {
      // Checking location
      if (!fuelStockState?.locationId) {
        isValid = false;
        error.locationId = 'Select location';
      } else {
        error.locationId = '';
      }
    }

    if (checkRolePermission('superAdmin_admin_locationManager', roleData)) {
      // Checking branch
      if (!fuelStockState?.branchId) {
        isValid = false;
        error.branchId = 'Select branch';
      } else {
        error.branchId = '';
      }
    }

    // Checking fuel type
    if (!fuelStockState?.fuelTypeId) {
      isValid = false;
      error.fuelTypeId = 'Select fuel type';
    } else {
      error.fuelTypeId = '';
    }

    // Checking stockIn
    if (!fuelStockState?.stockIn) {
      isValid = false;
      error.stockIn = 'Enter fuel quantity';
    } else {
      error.stockIn = '';
    }

    // Checking amount
    if (!fuelStockState?.amount) {
      isValid = false;
      error.amount = 'Enter amount';
    } else {
      error.amount = '';
    }

    // UPDATE BRANCH ERROR
    updateFuelStockError(error);
    return isValid;
  },

  getFuelStockData: async (
    offset,
    limit,
    search,
    companyId,
    locationId,
    branchId,
    isScroll,
  ) => {
    try {
      const { fuelStockState } = get();
      const { fuelStockData } = fuelStockState;

      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/fuelStock/getAllFuelStock',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          search: search ?? '',
          companyId: companyId ?? '',
          locationId: locationId ?? '',
          branchId: branchId ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          fuelStockState: {
            ...fuelStockState,
            fuelStockData: isScroll
              ? [...fuelStockData, ...data?.fuelStockData]
              : (data?.fuelStockData ?? []),
            totalFuelStockDataCount: data?.count ?? 0,
            offset: offset ?? 0,
            limit: limit ?? 10,
            search: search ?? '',
            dummyFilterCompanyId: '',
            filterCompanyId: companyId ?? '',
            dummyFilterLocationId: '',
            filterLocationId: locationId ?? '',
            dummyFilterBranchId: '',
            filterBranchId: branchId ?? '',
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

  upsertFuelStock: async (authTokenData) => {
    try {
      const { fuelStockState } = get();
      const { branchId, fuelTypeId, stockIn, amount, vehicleNumber, remarks } =
        fuelStockState;

      set({ upsertLoading: true });
      const data = {
        branchId: checkRolePermission(
          'superAdmin_admin_locationManager',
          authTokenData?.roles,
        )
          ? branchId
          : authTokenData?.branchId,
        fuelTypeId: fuelTypeId ?? '',
        stockIn: stockIn ?? '',
        amount: amount ?? '',
        vehicleNumber: vehicleNumber ?? '',
        remarks: remarks ?? '',
      };

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/fuelStock/upsertFuelStock`,
        {
          ...data,
        },
        true,
      );
      if (response?.data?.status?.code === 200) {
        toast.success(response?.data?.status?.message);
      } else {
        toast.error(response?.data?.status?.message);
      }

      set({ upsertLoading: false });
      return response?.data?.status?.code;
    } catch (err) {
      set({ upsertLoading: false });
      log('error', err);
      return toast.error(
        err?.response?.data?.status?.message ??
          err?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  getAvailableFuelTypeDataByBranchId: async (branchId) => {
    try {
      const { fuelStockState } = get();

      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/fuelStock/getAvailableFuelTypeDataByBranchId',
        'post',
        {
          branchId: branchId ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          fuelStockState: {
            ...fuelStockState,
            availableFuelTypeData: data?.availableFuelTypeByBranchIdData ?? [],
            maximumAndAvailableFuelData:
              data?.maximumAndAvailableFuelData ?? [],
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
