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
import { useMaster } from './master';

export const usePump = create((set, get) => ({
  pumpState: {
    offset: 0,
    limit: 10,
    search: '',
    dummyFilterCompanyId: '',
    filterCompanyId: '',
    dummyFilterLocationId: '',
    filterLocationId: '',
    dummyFilterBranchId: '',
    filterBranchId: '',
    pumpData: [],
    totalPumpDataCount: 0,
    companyId: '',
    locationId: '',
    branchId: '',
    pumpNumber: '',
    pumpType: '',
    id: '',
    error: {
      companyId: '',
      locationId: '',
      branchId: '',
      pumpNumber: '',
      pumpType: '',
    },
  },
  loading: null,
  upsertLoading: null,
  error: null,

  updatePumpData: (key, value) => {
    const { pumpState } = get();
    if (key === 'companyId') {
      set({
        pumpState: {
          ...pumpState,
          [key]: value,
          locationId: '',
          branchId: '',
        },
      });
    } else if (key === 'locationId') {
      set({
        pumpState: {
          ...pumpState,
          [key]: value,
          branchId: '',
        },
      });
    } else {
      set({
        pumpState: {
          ...pumpState,
          [key]: value,
        },
      });
    }
  },

  updatePumpDummyFilterData: () => {
    const { pumpState } = get();
    set({
      pumpState: {
        ...pumpState,
        dummyFilterCompanyId: '',
        dummyFilterLocationId: '',
        dummyFilterBranchId: '',
      },
    });
  },

  setEditPumpData: async (data, authTokenData) => {
    const { pumpState } = get();

    const {
      getCompanyMasterData,
      getLocationMasterData,
      getBranchMasterData,
      getPumpTypeMasterData,
    } = useMaster.getState();

    if (checkRolePermission('superAdmin', authTokenData?.roles)) {
      await getCompanyMasterData();
      await getLocationMasterData(data?.companyId);
      await getBranchMasterData(data?.companyId, data?.locationId);
    } else if (checkRolePermission('admin', authTokenData?.roles)) {
      await getLocationMasterData(authTokenData?.companyId);
      await getBranchMasterData(authTokenData?.companyId, data?.locationId);
    } else {
      await getBranchMasterData(
        authTokenData?.companyId,
        authTokenData?.locationId,
      );
    }

    await getPumpTypeMasterData();
    set({
      pumpState: {
        ...pumpState,
        companyId: data?.companyId ?? '',
        locationId: data?.locationId ?? '',
        branchId: data?.branchId ?? '',
        pumpNumber: data?.pumpNumber ?? '',
        pumpType: data?.pumpTypeId ?? '',
        id: data?.id ?? '',
        error: {
          companyId: '',
          locationId: '',
          branchId: '',
          pumpNumber: '',
          pumpType: '',
        },
      },
    });
  },

  clearEditPumpData: () => {
    const { pumpState } = get();
    set({
      pumpState: {
        ...pumpState,
        companyId: '',
        locationId: '',
        branchId: '',
        pumpNumber: '',
        pumpType: '',
        id: '',
        error: {
          companyId: '',
          locationId: '',
          branchId: '',
          pumpNumber: '',
          pumpType: '',
        },
      },
    });
  },

  updatePumpError: (value) => {
    const { pumpState } = get();
    set({
      pumpState: {
        ...pumpState,
        error: value,
      },
    });
  },

  isIamValidToSave: (roleData) => {
    const { pumpState, updatePumpError } = get();

    const pumpStateCopy = JSON.parse(JSON.stringify(pumpState));

    let isValid = true;
    const error = pumpStateCopy?.error;

    if (checkRolePermission('superAdmin', roleData)) {
      // Checking company
      if (!pumpState?.companyId) {
        isValid = false;
        error.companyId = 'Select company';
      } else {
        error.companyId = '';
      }
    }

    if (checkRolePermission('superAdmin_admin', roleData)) {
      // Checking location
      if (!pumpState?.locationId) {
        isValid = false;
        error.locationId = 'Select location';
      } else {
        error.locationId = '';
      }
    }

    if (checkRolePermission('superAdmin_admin_locationManager', roleData)) {
      // Checking branch
      if (!pumpState?.branchId) {
        isValid = false;
        error.branchId = 'Select branch';
      } else {
        error.branchId = '';
      }
    }
    // Checking pump number
    if (!pumpState?.pumpNumber) {
      isValid = false;
      error.pumpNumber = 'Enter pump number';
    } else {
      error.pumpNumber = '';
    }

    // Checking pump type
    if (!pumpState?.pumpType) {
      isValid = false;
      error.pumpType = 'Select pump type';
    } else {
      error.pumpType = '';
    }

    // UPDATE BRANCH ERROR
    updatePumpError(error);
    return isValid;
  },

  getPumpData: async (
    offset,
    limit,
    search,
    companyId,
    locationId,
    branchId,
    isScroll,
  ) => {
    try {
      const { pumpState } = get();
      const { pumpData } = pumpState;

      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/pump/getAllPump',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          pumpName: '',
          pumpNumber: search?.length > 0 ? parseInt(search) : undefined,
          companyId: companyId ?? '',
          locationId: locationId ?? '',
          branchId: branchId ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          pumpState: {
            ...pumpState,
            pumpData: isScroll
              ? [...pumpData, ...data?.pumpData]
              : (data?.pumpData ?? []),
            totalPumpDataCount: data?.count ?? 0,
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

  upsertPump: async (authTokenData) => {
    try {
      const { pumpState } = get();
      const { locationId, branchId, pumpNumber, pumpType, id } = pumpState;

      set({ upsertLoading: true });
      const data = {
        id: id ?? '',
        locationId: checkRolePermission(
          'superAdmin_admin',
          authTokenData?.roles,
        )
          ? locationId
          : authTokenData?.locationId,
        branchId: checkRolePermission(
          'superAdmin_admin_locationManager',
          authTokenData?.roles,
        )
          ? branchId
          : authTokenData?.branchId,
        pumpNumber: pumpNumber ?? '',
        pumpType: pumpType ?? '',
      };

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/pump/upsertPump`,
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

  pumpStatusChange: async (pumpId, status) => {
    try {
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/pump/updatePumpStatus`,
        {
          pumpId: pumpId,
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
