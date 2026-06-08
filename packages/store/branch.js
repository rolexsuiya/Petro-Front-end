/* eslint-disable no-unused-vars */
import { envConfig } from '@petroleum/config';
import { log } from '@petroleum/logger';
import { httpRequest, queryClient } from '@petroleum/utils';
import { toast } from 'react-hot-toast';
import { create } from 'zustand';

export const useBranch = create((set, get) => ({
  branchState: {
    offset: 0,
    limit: 10,
    search: '',
    dummyFilterCompanyId: '',
    filterCompanyId: '',
    filterLocationId: '',
    dummyFilterLocationId: '',
    branchData: [],
    totalBranchDataCount: 0,
    companyId: '',
    locationId: '',
    branchName: '',
    branchAddress: '',
    branchImage: '',
    branchImageDetail: {},
    petrolTankMaximumCapacity: null,
    speedPetrolTankMaximumCapacity: null,
    dieselTankMaximumCapacity: null,
    lpgGasTankMaximumCapacity: null,
    cngGasTankMaximumCapacity: null,
    oilTankMaximumCapacity: null,
    id: '',
    error: {
      companyId: '',
      locationId: '',
      branchName: '',
      branchAddress: '',
    },
  },
  loading: null,
  upsertLoading: null,
  error: null,

  updateBranchData: (key, value) => {
    const { branchState } = get();
    const { error } = branchState;
    set({
      branchState: {
        ...branchState,
        [key]: value,
        error: {
          ...error,
          [key]: '',
        },
      },
    });
  },

  updateBranchImage: (branchImage, branchImageDetail) => {
    const { branchState } = get();
    set({
      branchState: {
        ...branchState,
        branchImage,
        branchImageDetail,
      },
    });
  },

  clearBranchDummyFilterData: () => {
    const { branchState } = get();
    set({
      branchState: {
        ...branchState,
        dummyFilterCompanyId: '',
        dummyFilterLocationId: '',
      },
    });
  },

  setEditBranchData: (data) => {
    const { branchState } = get();
    set({
      branchState: {
        ...branchState,
        companyId: data?.companyId ?? '',
        locationId: data?.locationId ?? '',
        branchName: data?.branchName ?? '',
        branchAddress: data?.branchAddress ?? '',
        branchImage: data?.branchImage ?? '',
        branchImageDetail: data?.branchImageDetail ?? '',
        petrolTankMaximumCapacity:
          data?.petrolTankMaximumCapacity && data?.petrolTankMaximumCapacity > 0
            ? data?.petrolTankMaximumCapacity
            : null,
        speedPetrolTankMaximumCapacity:
          data?.speedPetrolTankMaximumCapacity &&
          data?.speedPetrolTankMaximumCapacity > 0
            ? data?.speedPetrolTankMaximumCapacity
            : null,
        dieselTankMaximumCapacity:
          data?.dieselTankMaximumCapacity && data?.dieselTankMaximumCapacity > 0
            ? data?.dieselTankMaximumCapacity
            : null,
        lpgGasTankMaximumCapacity:
          data?.lpgGasTankMaximumCapacity && data?.lpgGasTankMaximumCapacity > 0
            ? data?.lpgGasTankMaximumCapacity
            : null,
        cngGasTankMaximumCapacity:
          data?.cngGasTankMaximumCapacity && data?.cngGasTankMaximumCapacity > 0
            ? data?.cngGasTankMaximumCapacity
            : null,
        oilTankMaximumCapacity:
          data?.oilTankMaximumCapacity && data?.oilTankMaximumCapacity > 0
            ? data?.oilTankMaximumCapacity
            : null,
        id: data?.id ?? '',
        error: {
          companyId: '',
          locationId: '',
          branchName: '',
          branchAddress: '',
        },
      },
    });
  },

  clearEditBranchData: () => {
    const { branchState } = get();
    set({
      branchState: {
        ...branchState,
        companyId: '',
        locationId: '',
        branchName: '',
        branchAddress: '',
        branchImage: '',
        branchImageDetail: {},
        petrolTankMaximumCapacity: null,
        speedPetrolTankMaximumCapacity: null,
        dieselTankMaximumCapacity: null,
        lpgGasTankMaximumCapacity: null,
        cngGasTankMaximumCapacity: null,
        oilTankMaximumCapacity: null,
        id: '',
        error: {
          companyId: '',
          locationId: '',
          branchName: '',
          branchAddress: '',
        },
      },
    });
  },

  updateBranchError: (value) => {
    const { branchState } = get();
    set({
      branchState: {
        ...branchState,
        error: value,
      },
    });
  },

  isIamValidToSave: (roleData) => {
    const { branchState, updateBranchError } = get();

    const branchStateCopy = JSON.parse(JSON.stringify(branchState));

    let isValid = true;
    const error = branchStateCopy?.error;
    if (roleData?.includes(1)) {
      // Checking company
      if (!branchState?.companyId) {
        isValid = false;
        error.companyId = 'Select company';
      } else {
        error.companyId = '';
      }
    }
    if (roleData?.includes(1 || 2)) {
      // Checking location
      if (!branchState?.locationId) {
        isValid = false;
        error.locationId = 'Select location';
      } else {
        error.locationId = '';
      }
    }

    // Checking branch name
    if (!branchState?.branchName) {
      isValid = false;
      error.branchName = 'Enter branch name';
    } else {
      error.branchName = '';
    }

    // Checking branch address
    if (!branchState?.branchAddress) {
      isValid = false;
      error.branchAddress = 'Enter branch address';
    } else {
      error.branchAddress = '';
    }

    // UPDATE BRANCH ERROR
    updateBranchError(error);
    return isValid;
  },

  getBranchData: async (
    offset,
    limit,
    search,
    companyId,
    locationId,
    isScroll,
  ) => {
    try {
      const { branchState } = get();
      const { branchData } = branchState;
      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/branch/getAllBranch',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          search: search ?? '',
          companyId: companyId ?? '',
          locationId: locationId ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          branchState: {
            ...branchState,
            branchData: isScroll
              ? [...branchData, ...data?.branchData]
              : (data?.branchData ?? []),
            totalBranchDataCount: data?.count ?? 0,
            offset: offset ?? 0,
            limit: limit ?? 10,
            search: search ?? '',
            dummyFilterCompanyId: '',
            filterCompanyId: companyId ?? '',
            dummyFilterLocationId: '',
            filterLocationId: locationId ?? '',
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

  upsertBranch: async (payloadData) => {
    try {
      set({ upsertLoading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/branch/upsertBranch`,
        {
          ...payloadData,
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

  branchStatusChange: async (branchId, status) => {
    try {
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/branch/updateBranchStatus`,
        {
          branchId: branchId,
          status: status,
        },
        true,
      );
      if (response?.data?.status?.code === 200) {
        toast.success(response?.data?.status?.message);
      }
      return response?.data?.status?.code;
    } catch (err) {
      log('error', err);
      return toast.error(
        err?.response?.data?.status?.message ??
          err?.message ??
          'Something went wrong please try again!',
      );
    }
  },
}));
