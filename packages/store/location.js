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

export const useLocation = create((set, get) => ({
  locationState: {
    offset: 0,
    limit: 10,
    search: '',
    filterCompanyId: '',
    dummyFilterCompanyId: '',
    locationData: [],
    totalLocationDataCount: 0,
    companyId: '',
    locationName: '',
    locationAddress: '',
    locationImage: '',
    locationImageDetail: {},
    petrolPrice: null,
    speedPetrolPrice: null,
    dieselPrice: null,
    lpgGasPrice: null,
    cngGasPrice: null,
    oilPrice: null,
    id: '',
    error: {
      companyId: '',
      locationName: '',
      locationAddress: '',
    },
  },
  loading: null,
  upsertLoading: null,
  error: null,

  updateLocationData: (key, value) => {
    const { locationState } = get();
    const { error } = locationState;
    set({
      locationState: {
        ...locationState,
        [key]: value,
        error: {
          ...error,
          [key]: '',
        },
      },
    });
  },

  updateLocationImage: (locationImage, locationImageDetail) => {
    const { locationState } = get();
    set({
      locationState: {
        ...locationState,
        locationImage,
        locationImageDetail,
      },
    });
  },

  setEditLocationData: (data) => {
    const { locationState } = get();
    set({
      locationState: {
        ...locationState,
        companyId: data?.companyId ?? '',
        locationName: data?.locationName ?? '',
        locationAddress: data?.locationAddress ?? '',
        locationImage: data?.locationImage ?? '',
        locationImageDetail: data?.locationImageDetail ?? '',
        petrolPrice:
          data?.petrolPrice && data?.petrolPrice > 0 ? data?.petrolPrice : null,
        speedPetrolPrice:
          data?.speedPetrolPrice && data?.speedPetrolPrice > 0
            ? data?.speedPetrolPrice
            : null,
        dieselPrice:
          data?.dieselPrice && data?.dieselPrice > 0 ? data?.dieselPrice : null,
        lpgGasPrice:
          data?.lpgGasPrice && data?.lpgGasPrice > 0 ? data?.lpgGasPrice : null,
        cngGasPrice:
          data?.cngGasPrice && data?.cngGasPrice > 0 ? data?.cngGasPrice : null,
        oilPrice: data?.oilPrice && data?.oilPrice > 0 ? data?.oilPrice : null,
        id: data?.id ?? '',
        error: {
          companyId: '',
          locationName: '',
          locationAddress: '',
        },
      },
    });
  },

  clearEditLocationData: () => {
    const { locationState } = get();
    set({
      locationState: {
        ...locationState,
        companyId: '',
        locationName: '',
        locationAddress: '',
        locationImage: '',
        locationImageDetail: {},
        petrolPrice: null,
        speedPetrolPrice: null,
        dieselPrice: null,
        lpgGasPrice: null,
        cngGasPrice: null,
        oilPrice: null,
        id: '',
        error: {
          companyId: '',
          locationName: '',
          locationAddress: '',
        },
      },
    });
  },

  updateLocationError: (value) => {
    const { locationState } = get();
    set({
      locationState: {
        ...locationState,
        error: value,
      },
    });
  },

  isIamValidToSave: (loginUserRoleId) => {
    const { locationState, updateLocationError } = get();

    const locationStateCopy = JSON.parse(JSON.stringify(locationState));

    let isValid = true;
    const error = locationStateCopy?.error;

    // Checking company
    if (checkRolePermission('superAdmin', loginUserRoleId)) {
      if (!locationState?.companyId) {
        isValid = false;
        error.companyId = 'Select company';
      } else {
        error.companyId = '';
      }
    }

    // Checking location name
    if (!locationState?.locationName) {
      isValid = false;
      error.locationName = 'Enter location name';
    } else {
      error.locationName = '';
    }

    // Checking location address
    if (!locationState?.locationAddress) {
      isValid = false;
      error.locationAddress = 'Enter location address';
    } else {
      error.locationAddress = '';
    }

    // UPDATE LOCATION ERROR
    updateLocationError(error);
    return isValid;
  },

  getLocationData: async (offset, limit, search, companyId, isScroll) => {
    try {
      const { locationState } = get();
      const { locationData } = locationState;

      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/location/getAllLocation',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          search: search ?? '',
          companyId: companyId ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          locationState: {
            ...locationState,
            locationData: isScroll
              ? [...locationData, ...data?.locationData]
              : (data?.locationData ?? []),
            totalLocationDataCount: data?.count ?? 0,
            offset: offset ?? 0,
            limit: limit ?? 10,
            search: search ?? '',
            dummyFilterCompanyId: '',
            filterCompanyId: companyId ?? '',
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

  upsertLocation: async (payloadData) => {
    try {
      set({ upsertLoading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/location/upsertLocation`,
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

  locationStatusChange: async (locationId, status) => {
    try {
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/location/updateLocationStatus`,
        {
          locationId: locationId,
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
