import { envConfig } from '@petroleum/config';
import { log } from '@petroleum/logger';
import {
  calculateFuelQuantity,
  checkRolePermission,
  httpRequest,
  queryClient,
  showRolename,
} from '@petroleum/utils';
import moment from 'moment';
import toast from 'react-hot-toast';
import { create } from 'zustand';
import { useMaster } from './master';

export const constructWorkshetDetailsData = (data) => {
  const workshetDetailsData = [];
  if (Array.isArray(data) && data?.length > 0) {
    data.map((val) => {
      workshetDetailsData.push({
        id: val?.id ?? '',
        pumpId: val?.pumpId ?? '',
        pumpNumber: val?.pumpNumber ?? '',
        pumpName: val?.pumpName ?? '',
        fuelPrice: val?.fuelPrice ?? null,
        startTime: val?.startTime ?? '',
        endTime: val?.endTime ?? '',
        amount: val?.amount ?? null,
        quantity: val?.quantity ?? null,
        remarks: val?.remarks ?? '',
        fileUrl: val?.fileUrl ?? [],
      });
    });
  }
  return workshetDetailsData;
};

export const ConstructWorksheetStatusTrackData = (data) => {
  let arr = [];
  if (Array.isArray(data) && data?.length > 0) {
    data.map((val) => {
      arr.push({
        backgroundColor:
          val?.worksheetStatusId === 1
            ? 'orangeTints.200'
            : val?.worksheetStatusId === 2
              ? 'yellow.200'
              : val?.worksheetStatusId === 3
                ? 'green.200'
                : val?.worksheetStatusId === 4
                  ? 'error.200'
                  : '',
        color: '#fff',
        title: val?.worksheetStatusName ?? '',
        role:
          Array.isArray(val?.userRoleData) && val?.userRoleData?.length > 0
            ? showRolename(val?.userRoleData)
            : val?.userRoleData?.[0]?.name,
        reason: val?.reason ?? '',
        subTitle: val?.userName ?? '',
        dateTime: val?.createdAt ?? '',
        dateTimeFormat: 'DD MMM YYYY, hh:mm A',
      });
    });
  }
  return arr;
};

export const useWorksheet = create((set, get) => ({
  worksheetState: {
    offset: 0,
    limit: 10,
    search: '',
    dummyFilterCompanyId: '',
    filterCompanyId: '',
    dummyFilterLocationId: '',
    filterLocationId: '',
    dummyFilterBranchId: '',
    filterBranchId: '',
    dummyFilterEmployeeId: '',
    filterEmployeeId: '',
    startDate: '',
    endDate: '',
    statusId: 0,
    worksheetData: [],
    totalWorksheetDataCount: 0,
    worksheetId: '',
    employeeId: '',
    branchId: '',
    roleTypeId: '',
    worksheetDate: '',
    worksheetStatus: null,
    worksheetHistoryData: [],
    worksheetStatusName: '',
    totalAmount: 0,
    reason: '',
    worksheetDetails: [],
    worksheetDetailIndex: -1,
    worksheetDetailDrawerData: {
      id: '',
      pumpId: '',
      pumpNumber: '',
      pumpName: '',
      fuelPrice: null,
      startTime: '',
      endTime: '',
      amount: null,
      quantity: null,
      remarks: '',
      fileUrl: [],
    },
    error: {
      employeeId: '',
      roleTypeId: '',
      worksheetDate: '',
      totalAmount: '',
    },
    worksheetDetailsError: {
      pumpId: '',
      startTime: '',
      endTime: '',
      amount: null,
      quantity: null,
    },
    deleteWorksheetData: {
      worksheetId: '',
    },
    deleteWorksheetDeatailData: {
      index: null,
    },
  },
  loading: null,
  submitLoading: null,
  approvalLoading: null,
  rejectLoading: null,
  deleteLoading: null,
  worksheetLogLoading: null,
  error: null,

  clearWorksheetDummyFilterData: (key) => {
    const { worksheetState } = get();
    if (key === 'company') {
      set({
        worksheetState: {
          ...worksheetState,
          dummyFilterLocationId: '',
          dummyFilterBranchId: '',
          dummyFilterEmployeeId: '',
        },
      });
    } else if (key === 'location') {
      set({
        worksheetState: {
          ...worksheetState,
          dummyFilterBranchId: '',
          dummyFilterEmployeeId: '',
        },
      });
    } else if (key === 'branch') {
      set({
        worksheetState: {
          ...worksheetState,
          dummyFilterEmployeeId: '',
        },
      });
    } else {
      set({
        worksheetState: {
          ...worksheetState,
          dummyFilterCompanyId: '',
          dummyFilterLocationId: '',
          dummyFilterBranchId: '',
          dummyFilterEmployeeId: '',
        },
      });
    }
  },

  getWorksheetData: async (
    offset,
    limit,
    search,
    companyId,
    locationId,
    branchId,
    employeeId,
    startDate,
    endDate,
    statusId,
    isScroll,
  ) => {
    try {
      const { worksheetState } = get();
      const { worksheetData } = worksheetState;

      if (!isScroll) {
        set({ loading: true });
      }
      // setTimeout(async () => {
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/worksheet/getAllWorksheet',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          search: search ?? '',
          companyId: companyId ?? '',
          locationId: locationId ?? '',
          branchId: branchId ?? '',
          employeeId: employeeId ?? '',
          startDate: startDate ?? '',
          endDate: endDate ?? '',
          status: statusId ?? 0,
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          worksheetState: {
            ...worksheetState,
            worksheetData: isScroll
              ? [...worksheetData, ...data?.worksheetData]
              : (data?.worksheetData ?? []),
            totalWorksheetDataCount: data?.count ?? 0,
            offset: offset ?? 0,
            limit: limit ?? 10,
            search: search ?? '',
            dummyFilterCompanyId: '',
            filterCompanyId: companyId ?? '',
            dummyFilterLocationId: '',
            filterLocationId: locationId ?? '',
            dummyFilterBranchId: '',
            filterBranchId: branchId ?? '',

            dummyFilterEmployeeId: '',
            filterEmployeeId: employeeId ?? '',
            startDate: startDate ?? '',
            endDate: endDate ?? '',
            statusId: statusId ?? 0,
          },
        });
      } else {
        set({ loading: false });
      }
      return status?.code;
      // }, 1000);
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

  getWorksheetDataById: async (worksheetId, isBranchManagerUser) => {
    try {
      const { worksheetState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/worksheet/getWorksheetById',
        'post',
        {
          worksheetId: worksheetId,
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          worksheetState: {
            ...worksheetState,
            worksheetId: data?.worksheetData?.id ?? '',
            employeeId: data?.worksheetData?.userProfileId ?? '',
            branchId: data?.worksheetData?.branchId ?? '',
            roleTypeId: data?.worksheetData?.roleId ?? '',
            worksheetDate: data?.worksheetData?.worksheetDate
              ? new Date(data?.worksheetData?.worksheetDate)
              : '',
            worksheetStatus: data?.worksheetData?.worksheetStatus ?? null,
            worksheetStatusName: data?.worksheetData?.worksheetStatusName ?? '',
            totalAmount: data?.worksheetData?.totalAmount ?? 0,
            reason: data?.worksheetData?.reason ?? '',
            worksheetDetails:
              Array.isArray(data?.worksheetDetails) &&
              data?.worksheetDetails?.length > 0
                ? constructWorkshetDetailsData(data?.worksheetDetails)
                : [],
            error: {
              employeeId: '',
              roleTypeId: '',
              worksheetDate: '',
              totalAmount: '',
            },
            worksheetDetailsError: {
              pumpId: '',
              startTime: '',
              endTime: '',
              amount: null,
              quantity: null,
            },
          },
        });
        if (isBranchManagerUser) {
          const { getEmployeeRoleByEmployeeId } = useMaster.getState();
          await getEmployeeRoleByEmployeeId(data?.worksheetData?.userProfileId);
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

  updateWorksheetData: (key, value) => {
    const { worksheetState } = get();
    const { roleTypeId, employeeId } = worksheetState;
    if (key === 'employeeId') {
      set({
        worksheetState: {
          ...worksheetState,
          employeeId: value === employeeId ? '' : value,
          roleTypeId: '',
          totalAmount: 0,
          worksheetDetails: [],
        },
      });
    } else if (key === 'roleTypeId') {
      set({
        worksheetState: {
          ...worksheetState,
          roleTypeId: value === roleTypeId ? '' : value,
          totalAmount: 0,
          worksheetDetails: [],
        },
      });
    } else {
      set({
        worksheetState: {
          ...worksheetState,
          [key]: value,
        },
      });
    }
  },

  updateWorksheetDetailDrawerData: async (
    key,
    value,
    priceValue,
    pumpNumber,
    pumpName,
  ) => {
    const { worksheetState } = get();
    const { worksheetDetailDrawerData } = worksheetState;

    if (key === 'pumpId') {
      set({
        worksheetState: {
          ...worksheetState,
          worksheetDetailDrawerData: {
            ...worksheetDetailDrawerData,
            [key]: value,
            fuelPrice: priceValue,
            pumpNumber: pumpNumber,
            pumpName: pumpName,
            amount: null,
            quantity: null,
          },
        },
      });
    } else if (key === 'amount') {
      const { fuelPrice } = worksheetDetailDrawerData;
      if (fuelPrice) {
        const getQuentity = await calculateFuelQuantity(value, fuelPrice);
        set({
          worksheetState: {
            ...worksheetState,
            worksheetDetailDrawerData: {
              ...worksheetDetailDrawerData,
              amount: value && value > 0 ? parseInt(value) : 0,
              quantity: getQuentity,
            },
          },
        });
      } else {
        set({
          worksheetState: {
            ...worksheetState,
            worksheetDetailDrawerData: {
              ...worksheetDetailDrawerData,
              amount: '',
            },
          },
        });
        toast.error('Choose pump, before entering amount!');
      }
    } else {
      set({
        worksheetState: {
          ...worksheetState,
          worksheetDetailDrawerData: {
            ...worksheetDetailDrawerData,
            [key]: value,
          },
        },
      });
    }
  },

  updateWorksheetLogo: (mouURL, mouURLDetail) => {
    const { worksheetState } = get();
    set({
      worksheetState: {
        ...worksheetState,
        mouURL,
        mouURLDetail,
      },
    });
  },

  clearWorksheetDetailDrawerData: () => {
    const { worksheetState } = get();
    set({
      worksheetState: {
        ...worksheetState,
        worksheetDetailIndex: -1,
        worksheetDetailDrawerData: {
          id: '',
          pumpId: '',
          pumpNumber: '',
          pumpName: '',
          fuelPrice: null,
          startTime: '',
          endTime: '',
          amount: null,
          quantity: null,
          remarks: '',
          fileUrl: [],
        },
        worksheetDetailsError: {
          pumpId: '',
          startTime: '',
          endTime: '',
          amount: null,
          quantity: null,
        },
      },
    });
  },

  isIamValidToSave: (roles) => {
    const { worksheetState, updateWorksheetError } = get();

    const worksheetStateCopy = JSON.parse(JSON.stringify(worksheetState));

    let isValid = true;
    const error = worksheetStateCopy?.error;

    // Checking employee
    if (
      checkRolePermission('branchManager', roles) &&
      !worksheetState?.employeeId
    ) {
      isValid = false;
      error.employeeId = 'Select employee';
    } else {
      error.employeeId = '';
    }

    // Checking role type
    if (!worksheetState?.roleTypeId) {
      isValid = false;
      error.roleTypeId = 'Select role type';
    } else {
      error.roleTypeId = '';
    }

    // Checking worksheet date
    if (!worksheetState?.worksheetDate) {
      isValid = false;
      error.worksheetDate = 'Select worksheet date';
    } else {
      error.worksheetDate = '';
    }

    // UPDATE COMPANY ERROR
    updateWorksheetError('error', error);
    return isValid;
  },

  isIamValidToWorksheetDetails: () => {
    const { worksheetState, updateWorksheetError } = get();
    const { worksheetDetailDrawerData, worksheetDetailsError, roleTypeId } =
      worksheetState;

    const worksheetDetailsErrorCopy = JSON.parse(
      JSON.stringify(worksheetDetailsError),
    );

    let isValid = true;
    const error = worksheetDetailsErrorCopy;

    // Checking pump
    if (!worksheetDetailDrawerData?.pumpId && roleTypeId === 6) {
      isValid = false;
      error.pumpId = 'Select pump';
    } else {
      error.pumpId = '';
    }

    // Checking start time
    if (!worksheetDetailDrawerData?.startTime) {
      isValid = false;
      error.startTime = 'Select start time';
    } else {
      error.startTime = '';
    }

    // Checking end time
    if (!worksheetDetailDrawerData?.endTime) {
      isValid = false;
      error.endTime = 'Select end time';
    } else {
      error.endTime = '';
    }

    // Checking amount
    if (!worksheetDetailDrawerData?.amount && roleTypeId === 6) {
      isValid = false;
      error.amount = 'Enter amount';
    } else {
      error.amount = '';
    }

    // UPDATE COMPANY ERROR
    updateWorksheetError('worksheetDetailsError', error);
    return isValid;
  },

  updateWorksheetError: (key, value) => {
    const { worksheetState } = get();
    set({
      worksheetState: {
        ...worksheetState,
        [key]: value,
      },
    });
  },

  upsertWorksheet: async (type) => {
    try {
      const { worksheetState } = get();
      const {
        worksheetId,
        roleTypeId,
        worksheetDate,
        totalAmount,
        reason,
        worksheetDetails,
      } = worksheetState;

      type === 1 ? set({ loading: true }) : set({ submitLoading: true });
      const data = {
        id: worksheetId ?? '',
        roleId: roleTypeId,
        worksheetDate: worksheetDate
          ? moment(worksheetDate).format('yyyy-MM-DD')
          : '',
        worksheetStatus: type ?? 1,
        totalAmount: totalAmount ?? null,
        reason: reason ?? '',
        worksheetDetails: worksheetDetails ?? [],
      };

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/worksheet/upsertWorksheet`,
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
      type === 1 ? set({ loading: false }) : set({ submitLoading: false });
      return response?.data?.status?.code;
    } catch (err) {
      type === 1 ? set({ loading: false }) : set({ submitLoading: false });
      log('error', err);
      return toast.error(
        err?.response?.data?.status?.message ??
          err?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  upsertWorksheetByBranchManager: async (type) => {
    try {
      const { worksheetState } = get();
      const {
        worksheetId,
        employeeId,
        roleTypeId,
        worksheetDate,
        totalAmount,
        reason,
        worksheetDetails,
      } = worksheetState;

      type === 'Submit'
        ? set({ submitLoading: true })
        : set({ approvalLoading: true });
      const data = {
        id: worksheetId ?? '',
        employeeId: employeeId ?? '',
        roleId: roleTypeId,
        worksheetDate: worksheetDate
          ? moment(worksheetDate).format('yyyy-MM-DD')
          : '',
        worksheetStatus: type === 'Submit' ? 2 : type === 'Approve' ? 3 : 0,
        totalAmount: totalAmount ?? null,
        reason: reason ?? '',
        worksheetDetails: worksheetDetails ?? [],
      };

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/worksheet/upsertWorksheetByBranchManager`,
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
      type === 'Submit'
        ? set({ submitLoading: false })
        : set({ approvalLoading: false });
      return response?.data?.status?.code;
    } catch (err) {
      type === 'Submit'
        ? set({ submitLoading: false })
        : set({ approvalLoading: false });
      log('error', err);
      return toast.error(
        err?.response?.data?.status?.message ??
          err?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  clearEditWorksheetData: () => {
    const { worksheetState } = get();
    set({
      worksheetState: {
        ...worksheetState,
        offset: 0,
        limit: 10,
        search: '',
        dummyFilterCompanyId: '',
        filterCompanyId: '',
        dummyFilterLocationId: '',
        filterLocationId: '',
        dummyFilterBranchId: '',
        filterBranchId: '',
        dummyFilterEmployeeId: '',
        filterEmployeeId: '',
        startDate: '',
        endDate: '',
        statusId: 0,
        worksheetData: [],
        totalWorksheetDataCount: 0,
        worksheetId: '',
        employeeId: '',
        roleTypeId: '',
        worksheetDate: '',
        worksheetStatus: null,
        worksheetHistoryData: [],
        worksheetStatusName: '',
        totalAmount: 0,
        reason: '',
        worksheetDetails: [],
        worksheetDetailIndex: -1,
        worksheetDetailDrawerData: {
          id: '',
          pumpId: '',
          pumpNumber: '',
          pumpName: '',
          fuelPrice: null,
          startTime: '',
          endTime: '',
          amount: null,
          quantity: null,
          remarks: '',
          fileUrl: [],
        },
        error: {
          employeeId: '',
          roleTypeId: '',
          worksheetDate: '',
          totalAmount: '',
        },
        worksheetDetailsError: {
          pumpId: '',
          startTime: '',
          endTime: '',
          amount: null,
          quantity: null,
        },
        deleteWorksheetData: {
          worksheetId: '',
        },
        deleteWorksheetDeatailData: {
          index: null,
        },
      },
      loading: null,
    });
  },

  deleteWorksheet: async (worksheetId) => {
    try {
      set({ deleteLoading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/worksheet/deleteWorksheet`,
        {
          worksheetId: worksheetId,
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

  approveWorksheet: async () => {
    try {
      const { worksheetState } = get();
      const { worksheetId, roleTypeId, branchId } = worksheetState;

      set({ approvalLoading: true });

      const data = {
        worksheetId: worksheetId ?? '',
        roleId: roleTypeId,
        branchId: branchId,
      };

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/worksheet/approveWorksheet`,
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
      set({ approvalLoading: false });

      return response?.data?.status?.code;
    } catch (err) {
      set({ approvalLoading: false });
      log('error', err);
      return toast.error(
        err?.response?.data?.status?.message ??
          err?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  rejectWorksheet: async () => {
    try {
      const { worksheetState } = get();
      const { worksheetId, reason } = worksheetState;

      set({ rejectLoading: true });
      const data = {
        worksheetId: worksheetId ?? '',
        reason: reason ?? '',
      };

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/worksheet/rejectWorksheet`,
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
      set({ rejectLoading: false });
      return response?.data?.status?.code;
    } catch (err) {
      set({ rejectLoading: false });
      log('error', err);
      return toast.error(
        err?.response?.data?.status?.message ??
          err?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  getWorksheetHistoryById: async (worksheetId) => {
    try {
      const { worksheetState } = get();
      set({ worksheetLogLoading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/worksheet/worksheetStatusHistory',
        'post',
        {
          worksheetId: worksheetId,
        },
      ]);
      if (status?.code === 200) {
        set({
          worksheetLogLoading: false,
          worksheetState: {
            ...worksheetState,
            worksheetHistoryData:
              Array.isArray(data?.worksheetStatusHistoryData) &&
              data?.worksheetStatusHistoryData?.length > 0
                ? ConstructWorksheetStatusTrackData(
                    data?.worksheetStatusHistoryData,
                  )
                : [],
          },
        });
        return status?.code;
      }
      set({ worksheetLogLoading: false });
    } catch (error) {
      set({ worksheetLogLoading: false });
      log('error', error);
      return toast.error(
        error?.response?.data?.status?.message ??
          error?.message ??
          'Something went wrong please try again!',
      );
    }
  },
}));
