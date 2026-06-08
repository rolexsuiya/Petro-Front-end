import { envConfig } from '@petroleum/config';
import { log } from '@petroleum/logger';
import {
  checkRolePermission,
  httpRequest,
  queryClient,
} from '@petroleum/utils';
import toast from 'react-hot-toast';
import { create } from 'zustand';
import { useMaster } from './master';

export const useLocationManagerUser = create((set, get) => ({
  locationManagerUserState: {
    offset: 0,
    limit: 10,
    search: '',
    dummyFilterCompanyId: '',
    filterCompanyId: '',
    dummyFilterLocationId: '',
    filterLocationId: '',
    locationManagerUserData: [],
    totalLocationManagerUserDataCount: 0,
    locationManagerUserId: '',
    name: '',
    gender: '',
    age: '',
    address: '',
    countryCode: '',
    mobileNumber: '',
    emailId: '',
    companyId: '',
    locationId: '',
    error: {
      name: '',
      gender: '',
      age: '',
      address: '',
      countryCode: '',
      mobileNumber: '',
      emailId: '',
      companyId: '',
      locationId: '',
    },
    deleteLocationManagerUserData: {
      locationManagerUserName: '',
      locationManagerUserId: '',
    },
  },
  loading: null,
  deleteLoading: null,
  upsertLoading: null,
  error: null,

  getLocationManagerUserData: async (
    offset,
    limit,
    search,
    companyId,
    locationId,
    isScroll,
  ) => {
    try {
      const { locationManagerUserState } = get();
      const { locationManagerUserData } = locationManagerUserState;
      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/locationManagerUser/getAllLocationManagerUser',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          companyId: companyId ?? '',
          locationId: locationId ?? '',
          search: search ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          locationManagerUserState: {
            ...locationManagerUserState,
            locationManagerUserData: isScroll
              ? [...locationManagerUserData, ...data?.locationManagerUserData]
              : (data?.locationManagerUserData ?? []),
            totalLocationManagerUserDataCount: data?.count ?? 0,
            offset: offset ?? 0,
            limit: limit ?? 10,
            dummyFilterCompanyId: '',
            filterCompanyId: companyId ?? '',
            dummyFilterLocationId: '',
            filterLocationId: locationId ?? '',
            search: search ?? '',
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

  getLocationManagerUserDataById: async (locationManagerUserId) => {
    try {
      const { locationManagerUserState } = get();
      // const { useMaster } = get();
      const { getLocationMasterData } = useMaster.getState();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/locationManagerUser/getLocationManagerUserById',
        'post',
        {
          locationManagerUserId: locationManagerUserId,
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          locationManagerUserState: {
            ...locationManagerUserState,
            locationManagerUserId: data?.locationManagerUserData?.id ?? '',
            name: data?.locationManagerUserData?.name ?? '',
            gender: data?.locationManagerUserData?.genderId ?? '',
            age: data?.locationManagerUserData?.age ?? '',
            address: data?.locationManagerUserData?.address ?? '',
            countryCode: data?.locationManagerUserData?.countryCode ?? '',
            mobileNumber: data?.locationManagerUserData?.mobileNumber ?? '',
            emailId: data?.locationManagerUserData?.emailId ?? '',
            companyId: data?.locationManagerUserData?.companyId ?? '',
            locationId: data?.locationManagerUserData?.locationId ?? '',
            error: {
              name: '',
              gender: '',
              age: '',
              address: '',
              countryCode: '',
              mobileNumber: '',
              emailId: '',
              companyId: '',
              locationId: '',
            },
          },
        });
        if (data?.locationManagerUserData?.companyId) {
          await getLocationMasterData(data?.locationManagerUserData?.companyId);
        }
      }
      set({ loading: false });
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

  updateLocationManagerUserData: (key, value) => {
    const { locationManagerUserState } = get();
    if (key === 'mobileNumber') {
      set({
        locationManagerUserState: {
          ...locationManagerUserState,
          countryCode: value?.mobileCode,
          mobileNumber: value?.mobile,
        },
      });
    } else {
      set({
        locationManagerUserState: {
          ...locationManagerUserState,
          [key]: value,
        },
      });
    }
  },

  isIamValidToSave: (loginUserRoleId) => {
    const { locationManagerUserState, updateLocationManagerUserError } = get();

    const locationManagerUserStateCopy = JSON.parse(
      JSON.stringify(locationManagerUserState),
    );

    let isValid = true;
    const error = locationManagerUserStateCopy?.error;

    // Checking company name
    if (checkRolePermission('superAdmin', loginUserRoleId)) {
      if (!locationManagerUserState?.companyId) {
        isValid = false;
        error.companyId = 'Select company';
      } else {
        error.companyId = '';
      }
    }

    // Checking location name
    if (!locationManagerUserState?.locationId) {
      isValid = false;
      error.locationId = 'Select location';
    } else {
      error.locationId = '';
    }

    // Checking location manager user name
    if (!locationManagerUserState?.name) {
      isValid = false;
      error.name = 'Enter name';
    } else {
      error.name = '';
    }

    // Checking gender
    if (!locationManagerUserState?.gender) {
      isValid = false;
      error.gender = 'Select gender';
    } else {
      error.gender = '';
    }
    // Checking age
    if (!locationManagerUserState?.age) {
      isValid = false;
      error.age = 'Enter age';
    } else {
      error.age = '';
    }
    // Checking countryCode
    if (!locationManagerUserState?.countryCode) {
      isValid = false;
      error.countryCode = 'Select country code';
    } else {
      error.countryCode = '';
    }

    // Checking mobileNumber
    if (!locationManagerUserState?.mobileNumber) {
      isValid = false;
      error.mobileNumber = 'Enter mobile number';
    } else if (locationManagerUserState?.mobileNumber.length < 10) {
      isValid = false;
      error.mobileNumber = 'Enter a valid 10 digit mobile number';
    } else {
      error.mobileNumber = '';
    }

    // Checking emailId
    if (!locationManagerUserState?.emailId) {
      isValid = false;
      error.emailId = 'Enter email id';
    } else {
      error.emailId = '';
    }

    // UPDATE LOCATION MANAGER ERROR
    updateLocationManagerUserError(error);
    return isValid;
  },

  updateLocationManagerUserError: (value) => {
    const { locationManagerUserState } = get();
    set({
      locationManagerUserState: {
        ...locationManagerUserState,
        error: value,
      },
    });
  },

  upsertLocationManagerUser: async (payloadData) => {
    try {
      set({ loading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/locationManagerUser/upsertLocationManagerUser`,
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
      set({ loading: false });
      return response?.data?.status?.code;
    } catch (err) {
      set({ loading: false });
      log('error', err);
      return toast.error(
        err?.response?.data?.status?.message ??
          err?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  clearEditLocationManagerUserData: () => {
    const { locationManagerUserState } = get();
    set({
      locationManagerUserState: {
        ...locationManagerUserState,
        locationManagerUserId: '',
        name: '',
        gender: '',
        age: '',
        address: '',
        countryCode: '',
        mobileNumber: '',
        emailId: '',
        companyId: '',
        locationId: '',
        error: {
          name: '',
          gender: '',
          age: '',
          address: '',
          countryCode: '',
          mobileNumber: '',
          emailId: '',
          companyId: '',
          locationId: '',
        },
      },
    });
  },

  deleteLocationManagerUser: async (locationManagerUserId) => {
    try {
      set({ deleteLoading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/locationManagerUser/deleteLocationManagerUser`,
        {
          locationManagerUserId: locationManagerUserId,
        },
        true,
      );
      if (response?.data?.status?.code === 200) {
        toast.success(response?.data?.status?.message);
      }
      set({ deleteLoading: false });
      return response?.data?.status?.code;
    } catch (err) {
      set({ deleteLoading: false });
      log('error', err);
      return toast.error(
        err?.response?.data?.status?.message ??
          err?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  locationManagerUserStatusChange: async (locationManagerUserId, status) => {
    try {
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/locationManagerUser/updateLocationManagerUserStatus`,
        {
          locationManagerUserId: locationManagerUserId,
          statusId: status,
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
