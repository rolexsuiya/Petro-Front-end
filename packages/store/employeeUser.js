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

export const constructData = (data) => {
  const resultData = [];
  if (Array.isArray(data) && data?.length > 0) {
    data.map((val) => {
      resultData.push(val?.id);
    });
  }
  return resultData;
};

export const useEmployeeUser = create((set, get) => ({
  employeeUserState: {
    offset: 0,
    limit: 10,
    search: '',
    dummyFilterCompanyId: '',
    filterCompanyId: '',
    dummyFilterLocationId: '',
    filterLocationId: '',
    dummyFilterBranchId: '',
    filterBranchId: '',
    employeeUserData: [],
    totalEmployeeUserDataCount: 0,
    employeeUserId: '',
    name: '',
    gender: '',
    age: '',
    address: '',
    countryCode: '',
    mobileNumber: '',
    emailId: '',
    roleId: [],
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
      roleId: '',
      companyId: '',
      locationId: '',
      branchId: '',
    },
    deleteEmployeeUserData: {
      employeeUserName: '',
      employeeUserId: '',
    },
  },
  loading: null,
  deleteLoading: null,
  error: null,

  getEmployeeUserData: async (
    offset,
    limit,
    search,
    companyId,
    locationId,
    branchId,
    isScroll,
  ) => {
    try {
      const { employeeUserState } = get();
      const { employeeUserData } = employeeUserState;
      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/employeeUser/getAllEmployeeUser',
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
          employeeUserState: {
            ...employeeUserState,
            employeeUserData: isScroll
              ? [...employeeUserData, ...data?.employeeUserData]
              : (data?.employeeUserData ?? []),
            totalEmployeeUserDataCount: data?.count ?? 0,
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

  getEmployeeUserDataById: async (employeeUserId) => {
    try {
      const { employeeUserState } = get();
      // const { useMaster } = get();
      const { getLocationMasterData, getBranchMasterData } =
        useMaster.getState();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/employeeUser/getEmployeeUserById',
        'post',
        {
          employeeUserId: employeeUserId,
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          employeeUserState: {
            ...employeeUserState,
            employeeUserId: data?.employeeUserData?.id ?? '',
            name: data?.employeeUserData?.name ?? '',
            gender: data?.employeeUserData?.genderId ?? '',
            age: data?.employeeUserData?.age ?? '',
            address: data?.employeeUserData?.address ?? '',
            countryCode: data?.employeeUserData?.countryCode ?? '',
            mobileNumber: data?.employeeUserData?.mobileNumber ?? '',
            emailId: data?.employeeUserData?.emailId ?? '',
            roleId:
              Array.isArray(data?.employeeUserRoleData) &&
              data?.employeeUserRoleData?.length > 0
                ? constructData(data?.employeeUserRoleData)
                : [],
            companyId: data?.employeeUserData?.companyId ?? '',
            locationId: data?.employeeUserData?.locationId ?? '',
            branchId: data?.employeeUserData?.branchId ?? '',
            error: {
              name: '',
              gender: '',
              age: '',
              address: '',
              countryCode: '',
              mobileNumber: '',
              emailId: '',
              roleId: '',
              companyId: '',
              locationId: '',
              branchId: '',
            },
          },
        });
        if (data?.employeeUserData?.companyId) {
          await getLocationMasterData(data?.employeeUserData?.companyId);
        }
        if (
          data?.employeeUserData?.companyId &&
          data?.employeeUserData?.locationId
        ) {
          await getBranchMasterData(
            data?.employeeUserData?.companyId,
            data?.employeeUserData?.locationId,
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

  updateEmployeeUserData: (key, value) => {
    const { employeeUserState } = get();
    if (key === 'mobileNumber') {
      set({
        employeeUserState: {
          ...employeeUserState,
          countryCode: value?.mobileCode,
          mobileNumber: value?.mobile,
        },
      });
    } else if (key === 'companyId') {
      set({
        employeeUserState: {
          ...employeeUserState,
          [key]: value,
          locationId: '',
          branchId: '',
        },
      });
    } else if (key === 'locationId') {
      set({
        employeeUserState: {
          ...employeeUserState,
          [key]: value,
          branchId: '',
        },
      });
    } else if (key === 'roleId') {
      const { roleId } = employeeUserState;
      let roleIdCopy = JSON.parse(JSON.stringify(roleId));
      if (roleIdCopy.length > 0) {
        const roleIdFilter = roleIdCopy.filter((v) => v === value);
        if (!roleIdFilter?.length > 0) {
          roleIdCopy.push(value);
        } else {
          const roleIdFilterData = roleIdCopy.filter((v) => v !== value);
          roleIdCopy = roleIdFilterData;
        }
      } else {
        roleIdCopy.push(value);
      }
      set({
        employeeUserState: {
          ...employeeUserState,
          roleId: roleIdCopy,
        },
      });
    } else {
      set({
        employeeUserState: {
          ...employeeUserState,
          [key]: value,
        },
      });
    }
  },

  clearEmployeeUserDummyFilterData: () => {
    const { employeeUserState } = get();
    set({
      employeeUserState: {
        ...employeeUserState,
        dummyFilterCompanyId: '',
        dummyFilterLocationId: '',
        dummyFilterBranchId: '',
      },
    });
  },

  isIamValidToSave: (loginUserRoleId) => {
    const { employeeUserState, updateEmployeeUserError } = get();

    const employeeUserStateCopy = JSON.parse(JSON.stringify(employeeUserState));

    let isValid = true;
    const error = employeeUserStateCopy?.error;

    // Checking company
    if (checkRolePermission('superAdmin', loginUserRoleId)) {
      if (!employeeUserState?.companyId) {
        isValid = false;
        error.companyId = 'Select company';
      } else {
        error.companyId = '';
      }
    }

    // Checking location
    if (checkRolePermission('superAdmin_admin', loginUserRoleId)) {
      if (!employeeUserState?.locationId) {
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
      if (!employeeUserState?.branchId) {
        isValid = false;
        error.branchId = 'Select branch';
      } else {
        error.branchId = '';
      }
    }

    // Checking branch manager user name
    if (!employeeUserState?.name) {
      isValid = false;
      error.name = 'Enter name';
    } else {
      error.name = '';
    }

    // Checking gender
    if (!employeeUserState?.gender) {
      isValid = false;
      error.gender = 'Select gender';
    } else {
      error.gender = '';
    }
    // Checking age
    if (!employeeUserState?.age) {
      isValid = false;
      error.age = 'Enter age';
    } else {
      error.age = '';
    }
    // Checking countryCode
    if (!employeeUserState?.countryCode) {
      isValid = false;
      error.countryCode = 'Select country code';
    } else {
      error.countryCode = '';
    }

    // Checking mobileNumber
    if (!employeeUserState?.mobileNumber) {
      isValid = false;
      error.mobileNumber = 'Enter mobile number';
    } else if (employeeUserState?.mobileNumber.length < 10) {
      isValid = false;
      error.mobileNumber = 'Enter a valid 10 digit mobile number';
    } else {
      error.mobileNumber = '';
    }

    // Checking emailId
    if (!employeeUserState?.emailId) {
      isValid = false;
      error.emailId = 'Enter email id';
    } else {
      error.emailId = '';
    }
    // Checking roleId
    if (employeeUserState?.roleId?.length === 0) {
      isValid = false;
      error.roleId = 'Select role';
    } else {
      error.roleId = '';
    }

    // UPDATE BRANCH MANAGER ERROR
    updateEmployeeUserError(error);
    return isValid;
  },

  updateEmployeeUserError: (value) => {
    const { employeeUserState } = get();
    set({
      employeeUserState: {
        ...employeeUserState,
        error: value,
      },
    });
  },

  upsertEmployeeUser: async (payloadData) => {
    try {
      set({ loading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/employeeUser/upsertEmployeeUser`,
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

  clearEditEmployeeUserData: () => {
    const { employeeUserState } = get();
    set({
      employeeUserState: {
        ...employeeUserState,
        employeeUserId: '',
        name: '',
        gender: '',
        age: '',
        address: '',
        countryCode: '',
        mobileNumber: '',
        emailId: '',
        roleId: [],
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
          roleId: '',
          companyId: '',
          locationId: '',
          branchId: '',
        },
      },
    });
  },

  deleteEmployeeUser: async (employeeUserId) => {
    try {
      set({ deleteLoading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/employeeUser/deleteEmployeeUser`,
        {
          employeeUserId: employeeUserId,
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

  employeeUserStatusChange: async (employeeUserId, status) => {
    try {
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/employeeUser/updateEmployeeUserStatus`,
        {
          employeeUserId: employeeUserId,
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
