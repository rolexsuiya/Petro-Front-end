import { envConfig } from '@petroleum/config';
import { log } from '@petroleum/logger';
import {
  checkRolePermission,
  httpRequest,
  queryClient,
} from '@petroleum/utils';
import toast from 'react-hot-toast';
import { create } from 'zustand';

export const useAdminUser = create((set, get) => ({
  adminUserState: {
    offset: 0,
    limit: 10,
    search: '',
    dummyFilterCompanyId: '',
    filterCompanyId: '',
    adminUserData: [],
    totalAdminUserDataCount: 0,
    adminUserId: '',
    name: '',
    gender: '',
    age: '',
    address: '',
    countryCode: '',
    mobileNumber: '',
    emailId: '',
    companyId: '',
    error: {
      name: '',
      gender: '',
      age: '',
      address: '',
      countryCode: '',
      mobileNumber: '',
      emailId: '',
      companyId: '',
    },
    deleteAdminUserData: {
      adminUserName: '',
      adminUserId: '',
    },
  },
  loading: null,
  upsertLoading: null,
  deleteLoading: null,
  error: null,

  getAdminUserData: async (offset, limit, search, companyId, isScroll) => {
    try {
      const { adminUserState } = get();
      const { adminUserData } = adminUserState;
      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/adminUser/getAllAdminUser',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          companyId: companyId ?? '',
          search: search ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          adminUserState: {
            ...adminUserState,
            adminUserData: isScroll
              ? [...adminUserData, ...data?.adminUserData]
              : (data?.adminUserData ?? []),
            totalAdminUserDataCount: data?.count ?? 0,
            offset: offset ?? 0,
            limit: limit ?? 10,
            dummyFilterCompanyId: '',
            filterCompanyId: companyId ?? '',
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

  getAdminUserDataById: async (adminUserId) => {
    try {
      const { adminUserState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/adminUser/getAdminUserById',
        'post',
        {
          adminUserId: adminUserId,
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          adminUserState: {
            ...adminUserState,
            adminUserId: data?.adminUserData?.id ?? '',
            name: data?.adminUserData?.name ?? '',
            gender: data?.adminUserData?.genderId ?? '',
            age: data?.adminUserData?.age ?? '',
            address: data?.adminUserData?.address ?? '',
            countryCode: data?.adminUserData?.countryCode ?? '',
            mobileNumber: data?.adminUserData?.mobileNumber ?? '',
            emailId: data?.adminUserData?.emailId ?? '',
            companyId: data?.adminUserData?.companyId ?? '',
            error: {
              name: '',
              gender: '',
              age: '',
              address: '',
              countryCode: '',
              mobileNumber: '',
              emailId: '',
              companyId: '',
            },
          },
        });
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

  updateAdminUserData: (key, value) => {
    const { adminUserState } = get();
    const { error } = adminUserState;

    if (key === 'mobileNumber') {
      set({
        adminUserState: {
          ...adminUserState,
          countryCode: value?.mobileCode,
          mobileNumber: value?.mobile,
          error: {
            ...error,
            [key]: '',
          },
        },
      });
    } else {
      set({
        adminUserState: {
          ...adminUserState,
          [key]: value,
          error: {
            ...error,
            [key]: '',
          },
        },
      });
    }
  },

  isIamValidToSave: (loginUserRoleId) => {
    const { adminUserState, updateAdminUserError } = get();

    const adminUserStateCopy = JSON.parse(JSON.stringify(adminUserState));

    let isValid = true;
    const error = adminUserStateCopy?.error;

    // Checking company name
    if (checkRolePermission('superAdmin', loginUserRoleId)) {
      if (!adminUserState?.companyId) {
        isValid = false;
        error.companyId = 'Select company';
      } else {
        error.companyId = '';
      }
    }

    // Checking admin user name
    if (!adminUserState?.name) {
      isValid = false;
      error.name = 'Enter name';
    } else {
      error.name = '';
    }

    // Checking gender
    if (!adminUserState?.gender) {
      isValid = false;
      error.gender = 'Select gender';
    } else {
      error.gender = '';
    }
    // Checking age
    if (!adminUserState?.age) {
      isValid = false;
      error.age = 'Enter age';
    } else {
      error.age = '';
    }
    // Checking countryCode
    if (!adminUserState?.countryCode) {
      isValid = false;
      error.countryCode = 'Select country code';
    } else {
      error.countryCode = '';
    }

    // Checking mobileNumber
    if (!adminUserState?.mobileNumber) {
      isValid = false;
      error.mobileNumber = 'Enter mobile number';
    } else if (adminUserState?.mobileNumber.length < 10) {
      isValid = false;
      error.mobileNumber = 'Enter a valid 10 digit mobile number';
    } else {
      error.mobileNumber = '';
    }

    // Checking emailId
    if (!adminUserState?.emailId) {
      isValid = false;
      error.emailId = 'Enter email id';
    } else {
      error.emailId = '';
    }

    // UPDATE COMPANY ERROR
    updateAdminUserError(error);
    return isValid;
  },

  updateAdminUserError: (value) => {
    const { adminUserState } = get();
    set({
      adminUserState: {
        ...adminUserState,
        error: value,
      },
    });
  },

  upsertAdminUser: async (payloadData) => {
    try {
      set({ upsertLoading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/adminUser/upsertAdminUser`,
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

  clearEditAdminUserData: () => {
    const { adminUserState } = get();
    set({
      adminUserState: {
        ...adminUserState,
        adminUserId: '',
        name: '',
        gender: '',
        age: '',
        address: '',
        countryCode: '',
        mobileNumber: '',
        emailId: '',
        companyId: '',
        error: {
          name: '',
          gender: '',
          age: '',
          address: '',
          countryCode: '',
          mobileNumber: '',
          emailId: '',
          companyId: '',
        },
      },
    });
  },

  deleteAdminUser: async (adminUserId) => {
    try {
      set({ deleteLoading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/adminUser/deleteAdminUser`,
        {
          adminUserId: adminUserId,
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

  adminUserStatusChange: async (adminUserId, status) => {
    try {
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/adminUser/updateAdminUserStatus`,
        {
          adminUserId: adminUserId,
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
