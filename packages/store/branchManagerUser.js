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

export const useBranchManagerUser = create((set, get) => ({
  branchManagerUserState: {
    offset: 0,
    limit: 10,
    search: '',
    dummyFilterCompanyId: '',
    filterCompanyId: '',
    dummyFilterLocationId: '',
    filterLocationId: '',
    dummyFilterBranchId: '',
    filterBranchId: '',
    branchManagerUserData: [],
    totalBranchManagerUserDataCount: 0,
    branchManagerUserId: '',
    name: '',
    gender: '',
    age: '',
    address: '',
    countryCode: '',
    mobileNumber: '',
    emailId: '',
    companyId: '',
    locationId: '',
    branchId: '',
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
      branchId: '',
    },
    deleteBranchManagerUserData: {
      branchManagerUserName: '',
      branchManagerUserId: '',
    },
  },
  loading: null,
  deleteLoading: null,
  upsertLoading: null,
  error: null,

  clearBranchManagerUserDummyFilterData: () => {
    const { branchManagerUserState } = get();
    set({
      branchManagerUserState: {
        ...branchManagerUserState,
        dummyFilterCompanyId: '',
        dummyFilterLocationId: '',
        dummyFilterBranchId: '',
      },
    });
  },

  getBranchManagerUserData: async (
    offset,
    limit,
    search,
    companyId,
    locationId,
    branchId,
    isScroll,
  ) => {
    try {
      const { branchManagerUserState } = get();
      const { branchManagerUserData } = branchManagerUserState;
      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/branchManagerUser/getAllBranchManagerUser',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          companyId: companyId ?? '',
          locationId: locationId ?? '',
          branchId: branchId ?? '',
          search: search ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          branchManagerUserState: {
            ...branchManagerUserState,
            branchManagerUserData: isScroll
              ? [...branchManagerUserData, ...data?.branchManagerUserData]
              : (data?.branchManagerUserData ?? []),
            totalBranchManagerUserDataCount: data?.count ?? 0,
            offset: offset ?? 0,
            limit: limit ?? 10,
            dummyFilterCompanyId: '',
            filterCompanyId: companyId ?? '',
            dummyFilterLocationId: '',
            filterLocationId: locationId ?? '',
            dummyFilterBranchId: '',
            filterBranchId: branchId ?? '',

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

  getBranchManagerUserDataById: async (branchManagerUserId) => {
    try {
      const { branchManagerUserState } = get();
      // const { useMaster } = get();
      const { getLocationMasterData, getBranchMasterData } =
        useMaster.getState();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/branchManagerUser/getBranchManagerUserById',
        'post',
        {
          branchManagerUserId: branchManagerUserId,
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          branchManagerUserState: {
            ...branchManagerUserState,
            branchManagerUserId: data?.branchManagerUserData?.id ?? '',
            name: data?.branchManagerUserData?.name ?? '',
            gender: data?.branchManagerUserData?.genderId ?? '',
            age: data?.branchManagerUserData?.age ?? '',
            address: data?.branchManagerUserData?.address ?? '',
            countryCode: data?.branchManagerUserData?.countryCode ?? '',
            mobileNumber: data?.branchManagerUserData?.mobileNumber ?? '',
            emailId: data?.branchManagerUserData?.emailId ?? '',
            companyId: data?.branchManagerUserData?.companyId ?? '',
            locationId: data?.branchManagerUserData?.locationId ?? '',
            branchId: data?.branchManagerUserData?.branchId ?? '',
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
              branchId: '',
            },
          },
        });
        if (data?.branchManagerUserData?.companyId) {
          await getLocationMasterData(data?.branchManagerUserData?.companyId);
        }
        if (
          data?.branchManagerUserData?.companyId &&
          data?.branchManagerUserData?.locationId
        ) {
          await getBranchMasterData(
            data?.branchManagerUserData?.companyId,
            data?.branchManagerUserData?.locationId,
          );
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

  updateBranchManagerUserData: (key, value) => {
    const { branchManagerUserState } = get();
    if (key === 'mobileNumber') {
      set({
        branchManagerUserState: {
          ...branchManagerUserState,
          countryCode: value?.mobileCode,
          mobileNumber: value?.mobile,
        },
      });
    } else if (key === 'companyId') {
      set({
        branchManagerUserState: {
          ...branchManagerUserState,
          [key]: value,
          locationId: '',
          branchId: '',
        },
      });
    } else if (key === 'locationId') {
      set({
        branchManagerUserState: {
          ...branchManagerUserState,
          [key]: value,
          branchId: '',
        },
      });
    } else {
      set({
        branchManagerUserState: {
          ...branchManagerUserState,
          [key]: value,
        },
      });
    }
  },

  isIamValidToSave: (loginUserRoleId) => {
    const { branchManagerUserState, updateBranchManagerUserError } = get();

    const branchManagerUserStateCopy = JSON.parse(
      JSON.stringify(branchManagerUserState),
    );

    let isValid = true;
    const error = branchManagerUserStateCopy?.error;

    // Checking company
    if (checkRolePermission('superAdmin', loginUserRoleId)) {
      if (!branchManagerUserState?.companyId) {
        isValid = false;
        error.companyId = 'Select company';
      } else {
        error.companyId = '';
      }
    }
    // Checking location
    if (checkRolePermission('superAdmin_admin', loginUserRoleId)) {
      if (!branchManagerUserState?.locationId) {
        isValid = false;
        error.locationId = 'Select location';
      } else {
        error.locationId = '';
      }
    }

    // Checking branch
    if (
      checkRolePermission('superAdmin_admin_locationManager', loginUserRoleId)
    ) {
      if (!branchManagerUserState?.branchId) {
        isValid = false;
        error.branchId = 'Select branch';
      } else {
        error.branchId = '';
      }
    }

    // Checking branch manager user name
    if (!branchManagerUserState?.name) {
      isValid = false;
      error.name = 'Enter name';
    } else {
      error.name = '';
    }

    // Checking gender
    if (!branchManagerUserState?.gender) {
      isValid = false;
      error.gender = 'Select gender';
    } else {
      error.gender = '';
    }
    // Checking age
    if (!branchManagerUserState?.age) {
      isValid = false;
      error.age = 'Enter age';
    } else {
      error.age = '';
    }
    // Checking countryCode
    if (!branchManagerUserState?.countryCode) {
      isValid = false;
      error.countryCode = 'Select country code';
    } else {
      error.countryCode = '';
    }

    // Checking mobileNumber
    if (!branchManagerUserState?.mobileNumber) {
      isValid = false;
      error.mobileNumber = 'Enter mobile number';
    } else if (branchManagerUserState?.mobileNumber.length < 10) {
      isValid = false;
      error.mobileNumber = 'Enter a valid 10 digit mobile number';
    } else {
      error.mobileNumber = '';
    }

    // Checking emailId
    if (!branchManagerUserState?.emailId) {
      isValid = false;
      error.emailId = 'Enter email id';
    } else {
      error.emailId = '';
    }

    // UPDATE BRANCH MANAGER ERROR
    updateBranchManagerUserError(error);
    return isValid;
  },

  updateBranchManagerUserError: (value) => {
    const { branchManagerUserState } = get();
    set({
      branchManagerUserState: {
        ...branchManagerUserState,
        error: value,
      },
    });
  },

  upsertBranchManagerUser: async (payloadData) => {
    try {
      set({ loading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/branchManagerUser/upsertBranchManagerUser`,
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

  clearEditBranchManagerUserData: () => {
    const { branchManagerUserState } = get();
    set({
      branchManagerUserState: {
        ...branchManagerUserState,
        branchManagerUserId: '',
        name: '',
        gender: '',
        age: '',
        address: '',
        countryCode: '',
        mobileNumber: '',
        emailId: '',
        companyId: '',
        locationId: '',
        branchId: '',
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
          branchId: '',
        },
      },
    });
  },

  deleteBranchManagerUser: async (branchManagerUserId) => {
    try {
      set({ deleteLoading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/branchManagerUser/deleteBranchManagerUser`,
        {
          branchManagerUserId: branchManagerUserId,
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

  branchManagerUserStatusChange: async (branchManagerUserId, status) => {
    try {
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/branchManagerUser/updateBranchManagerUserStatus`,
        {
          branchManagerUserId: branchManagerUserId,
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
