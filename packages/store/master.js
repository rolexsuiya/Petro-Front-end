import { log } from '@petroleum/logger';
import { queryClient } from '@petroleum/utils';
import toast from 'react-hot-toast';
import { create } from 'zustand';

export const constructData = (data, key) => {
  var resultData = [];
  if (Array.isArray(data) && data?.length > 0) {
    data.map((val) => {
      resultData.push({
        value: val?.id ?? '',
        label: val?.[key] ?? '',
      });
    });
  }
  return resultData;
};

export const constructPumpTypeWithPriceData = (data) => {
  const resultData = [];
  if (Array.isArray(data) && data?.length > 0) {
    data.map((val) => {
      resultData.push({
        value: val?.id ?? '',
        label:
          val?.pumpNumber && val?.pumpName
            ? val?.pumpNumber + ' - ' + val?.pumpName
            : '',
        price: val?.price ?? 0,
        pumpNumber: val?.pumpNumber ?? '',
        pumpName: val?.pumpName ?? '',
      });
    });
  }
  return resultData;
};

export const constructWorksheetData = (data, type) => {
  var resultData = [];
  if (type === 'managerListFilter') {
    if (Array.isArray(data) && data?.length > 0) {
      data.map((val) => {
        if (val?.id !== 1) {
          resultData.push({
            value: val?.id ?? '',
            label: val?.name ?? '',
          });
        }
      });
    }
  } else if (type === 'employeeListFilter') {
    resultData = [
      {
        value: 0,
        label: 'All',
      },
    ];

    if (Array.isArray(data) && data?.length > 0) {
      data.map((val) => {
        resultData.push({
          value: val?.id ?? '',
          label: val?.name ?? '',
        });
      });
    }
  } else {
    if (Array.isArray(data) && data?.length > 0) {
      data.map((val) => {
        resultData.push({
          value: val?.id ?? '',
          label: val?.name ?? '',
        });
      });
    }
  }
  return resultData;
};

export const construcPumpTypeData = (data, key, type) => {
  var resultData = [];

  if (Array.isArray(data) && data?.length > 0) {
    if (type === 'listFilter') {
      resultData = [
        {
          value: 0,
          label: 'All',
        },
      ];
      data.map((val) => {
        resultData.push({
          value: val?.id ?? '',
          label: val?.[key] ?? '',
        });
      });
    } else {
      data.map((val) => {
        resultData.push({
          value: val?.id ?? '',
          label: val?.[key] ?? '',
        });
      });
    }
  }

  return resultData;
};

export const useMaster = create((set, get) => ({
  masterState: {
    companyMasterData: [],
    locationMasterData: [],
    branchMasterData: [],
    employeeMasterData: [],
    userRoleMasterData: [],
    employeeUserRoleMasterData: [],
    pumpTypeMasterData: [],
    pumpTypeWithPriceMasterData: [],
    userRoleByIdsMasterData: [],
    workSheetStatusMasterData: [],
  },
  loading: null,
  error: null,

  updateMasterState: (key, value) => {
    const { masterState } = get();
    set({
      masterState: {
        ...masterState,
        [key]: value,
      },
    });
  },

  getCompanyMasterData: async () => {
    try {
      const { masterState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/company/getAllCompanyMasterData',
        'post',
        {},
      ]);
      if (status?.code === 200) {
        const constructDataRes =
          Array.isArray(data) && data?.length > 0
            ? await constructData(data, 'companyName')
            : [];
        set({
          loading: false,
          masterState: {
            ...masterState,
            companyMasterData: constructDataRes,
          },
        });
        return constructDataRes;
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

  getLocationMasterData: async (companyId) => {
    try {
      const { masterState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/location/getAllLocationMasterData',
        'post',
        { companyId: companyId },
      ]);
      if (status?.code === 200) {
        const constructDataRes =
          Array.isArray(data) && data?.length > 0
            ? await constructData(data, 'locationName')
            : [];
        set({
          loading: false,
          masterState: {
            ...masterState,
            locationMasterData: constructDataRes,
          },
        });
        return constructDataRes;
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

  getBranchMasterData: async (companyId, locationId) => {
    try {
      const { masterState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/branch/getAllBranchMasterData',
        'post',
        { companyId: companyId, locationId: locationId },
      ]);
      if (status?.code === 200) {
        const constructDataRes =
          Array.isArray(data) && data?.length > 0
            ? await constructData(data, 'branchName')
            : [];
        set({
          loading: false,
          masterState: {
            ...masterState,
            branchMasterData: constructDataRes,
          },
        });
        return constructDataRes;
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

  getEmployeeMasterData: async (branchId) => {
    try {
      const { masterState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/employeeUser/getAllEmployeeUserData',
        'post',
        { branchId: branchId },
      ]);
      if (status?.code === 200) {
        const constructDataRes =
          Array.isArray(data) && data?.length > 0
            ? await constructData(data, 'name')
            : [];
        set({
          loading: false,
          masterState: {
            ...masterState,
            employeeMasterData: constructDataRes,
          },
        });
        return constructDataRes;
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

  getEmployeeRoleByEmployeeId: async (employeeId) => {
    try {
      const { masterState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/masters/getRoleByEmployeeId',
        'post',
        { employeeId: employeeId },
      ]);
      if (status?.code === 200) {
        const constructDataRes =
          Array.isArray(data) && data?.length > 0
            ? await constructData(data, 'roleName')
            : [];
        set({
          loading: false,
          masterState: {
            ...masterState,
            userRoleByIdsMasterData: constructDataRes,
          },
        });
        return constructDataRes;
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

  getUserRoleMasterData: async () => {
    try {
      const { masterState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/masters/getUserRoles',
        'get',
        {},
      ]);
      if (status?.code === 200) {
        const constructDataRes =
          Array.isArray(data) && data?.length > 0
            ? await constructData(data, 'name')
            : [];
        set({
          loading: false,
          masterState: {
            ...masterState,
            userRoleMasterData: constructDataRes,
          },
        });
        return constructDataRes;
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

  getEmployeeUserRoleMasterData: async () => {
    try {
      const { masterState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/masters/getEmployeeUserRoles',
        'get',
        {},
      ]);
      if (status?.code === 200) {
        const constructDataRes =
          Array.isArray(data) && data?.length > 0
            ? await constructData(data, 'name')
            : [];
        set({
          loading: false,
          masterState: {
            ...masterState,
            employeeUserRoleMasterData: constructDataRes,
          },
        });
        return constructDataRes;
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

  getUserRoleByIdsMasterData: async (roleIds) => {
    try {
      const { masterState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/masters/getUserRolesByIds',
        'post',
        { roleIds: roleIds ?? [] },
      ]);
      if (status?.code === 200) {
        const constructDataRes =
          Array.isArray(data) && data?.length > 0
            ? await constructData(data, 'name')
            : [];
        set({
          loading: false,
          masterState: {
            ...masterState,
            userRoleByIdsMasterData: constructDataRes,
          },
        });
        return constructDataRes;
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

  getPumpTypeMasterData: async (type, key) => {
    try {
      const { masterState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/masters/getPumpType',
        'get',
        {},
      ]);
      if (status?.code === 200) {
        const constructDataRes =
          Array.isArray(data) && data?.length > 0
            ? await construcPumpTypeData(
                data,
                key === 'shortName' ? 'shortName' : 'name',
                type,
              )
            : [];
        set({
          loading: false,
          masterState: {
            ...masterState,
            pumpTypeMasterData: constructDataRes,
          },
        });
        return constructDataRes;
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

  getPumpTypeWithPriceMasterData: async () => {
    try {
      const { masterState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/masters/getPumpTypeWithPrice',
        'get',
        {},
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          masterState: {
            ...masterState,
            pumpTypeWithPriceMasterData:
              Array.isArray(data) && data?.length > 0
                ? await constructPumpTypeWithPriceData(data)
                : [],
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

  getWorkSheetStatusMasterData: async (type) => {
    try {
      const { masterState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/masters/getWorkSheetStatus',
        'get',
        {},
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          masterState: {
            ...masterState,
            workSheetStatusMasterData:
              Array.isArray(data) && data?.length > 0
                ? await constructWorksheetData(data, type)
                : [],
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

  getCreditCustomerStatusMasterData: async (type) => {
    try {
      const { masterState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/masters/getCreditCustomerStatus',
        'get',
        {},
      ]);
      if (status?.code === 200) {
        const constructDataRes =
          Array.isArray(data) && data?.length > 0
            ? await constructWorksheetData(data, type)
            : [];

        set({
          loading: false,
          masterState: {
            ...masterState,
            creditCustomerStatusMasterData: constructDataRes,
          },
        });
        return constructDataRes;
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

  getCreditTransactionTypeMasterData: async () => {
    try {
      const { masterState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/masters/getCreditTransactionType',
        'get',
        {},
      ]);
      if (status?.code === 200) {
        const constructDataRes =
          Array.isArray(data) && data?.length > 0
            ? await constructData(data, 'name')
            : [];
        set({
          loading: false,
          masterState: {
            ...masterState,
            creditTransactionTypeMasterData: constructDataRes,
          },
        });
        return constructDataRes;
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
}));
