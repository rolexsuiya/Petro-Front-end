import { envConfig } from '@petroleum/config';
import { log } from '@petroleum/logger';
import { httpRequest, queryClient } from '@petroleum/utils';
import moment from 'moment';
import toast from 'react-hot-toast';
import { create } from 'zustand';

export const useContract = create((set, get) => ({
  contractState: {
    offset: 0,
    limit: 10,
    search: '',
    dummyFilterCompanyId: '',
    filterCompanyId: '',
    contractData: [],
    totalContractDataCount: 0,
    companyContractId: '',
    companyId: '',
    contractStartDate: '',
    contractEndDate: '',
    adminUserCount: null,
    locationManagerUserCount: null,
    branchManagerUserCount: null,
    employeeUserCount: null,
    contractBasicAmount: '',
    contractTotalAmount: '',
    mouURL: '',
    mouURLDetail: {},
    error: {
      companyId: '',
      contractStartDate: '',
      contractEndDate: '',
      adminUserCount: '',
      locationManagerUserCount: '',
      branchManagerUserCount: '',
      employeeUserCount: '',
      contractBasicAmount: '',
      mouURL: '',
    },
    deleteContractData: {
      companyContractId: '',
      contractId: '',
    },
  },
  loading: null,
  upsertLoading: null,
  deleteLoading: null,
  error: null,

  // GET CONTRACT DATA API
  getContractData: async (offset, limit, search, companyId, isScroll) => {
    try {
      const { contractState } = get();
      const { contractData } = contractState;
      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/contract/getAllContract',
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
          contractState: {
            ...contractState,
            contractData: isScroll
              ? [...contractData, ...data?.contractData]
              : (data?.contractData ?? []),
            totalContractDataCount: data?.count ?? 0,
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

  // GET CONTRACT DATA BY ID
  getContractDataById: async (contractId) => {
    try {
      const { contractState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/contract/getContractById',
        'post',
        {
          id: contractId,
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          contractState: {
            ...contractState,
            companyContractId: data?.companyContractId ?? '',
            companyId: data?.companyId ?? '',
            contractStartDate: data?.contractStartDate
              ? new Date(data?.contractStartDate)
              : '',
            contractEndDate: data?.contractEndDate
              ? new Date(data?.contractEndDate)
              : '',
            adminUserCount: data?.adminUserCount ?? '',
            locationManagerUserCount: data?.locationManagerUserCount ?? '',
            branchManagerUserCount: data?.branchManagerUserCount ?? '',
            employeeUserCount: data?.employeeUserCount ?? '',
            contractBasicAmount: data?.contractBasicAmount ?? '',
            contractTotalAmount: data?.contractTotalAmount ?? '',
            mouURL: data?.mouURL ?? '',
            mouURLDetail: data?.mouURLDetail ?? {},
            error: {
              companyId: '',
              contractStartDate: '',
              contractEndDate: '',
              adminUserCount: '',
              locationManagerUserCount: '',
              branchManagerUserCount: '',
              employeeUserCount: '',
              contractBasicAmount: '',
              mouURL: '',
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

  // UPDATE CONTRACT STORE
  updateContractData: (key, value) => {
    const { contractState } = get();
    if (key === 'contractBasicAmount') {
      set({
        contractState: {
          ...contractState,
          contractBasicAmount: value,
          contractTotalAmount: value,
        },
      });
    } else {
      set({
        contractState: {
          ...contractState,
          [key]: value,
        },
      });
    }
  },

  // UPDATE CONTRACT LOGO STATE
  updateContractLogo: (mouURL, mouURLDetail) => {
    const { contractState } = get();
    set({
      contractState: {
        ...contractState,
        mouURL,
        mouURLDetail,
      },
    });
  },

  // CHECK VALIDATION FUNCTION
  isIamValidToSave: () => {
    const { contractState, updateContractError } = get();

    const contractStateCopy = JSON.parse(JSON.stringify(contractState));

    let isValid = true;
    const error = contractStateCopy?.error;

    // Checking company name
    if (!contractState?.companyId) {
      isValid = false;
      error.companyId = 'Select company';
    } else {
      error.companyId = '';
    }

    // Checking contract start date
    if (!contractState?.contractStartDate) {
      isValid = false;
      error.contractStartDate = 'Select contract start date';
    } else {
      error.contractStartDate = '';
    }

    // Checking contract end date
    if (!contractState?.contractEndDate) {
      isValid = false;
      error.contractEndDate = 'Select contract end date';
    } else {
      error.contractEndDate = '';
    }

    // Checking admin user count
    if (!contractState?.adminUserCount) {
      isValid = false;
      error.adminUserCount = 'Enter admin user count';
    } else {
      error.adminUserCount = '';
    }
    // Checking location manager user count
    if (!contractState?.locationManagerUserCount) {
      isValid = false;
      error.locationManagerUserCount = 'Enter location manager user count';
    } else {
      error.locationManagerUserCount = '';
    }
    // Checking branch manager user count
    if (!contractState?.branchManagerUserCount) {
      isValid = false;
      error.branchManagerUserCount = 'Enter branch manager user count';
    } else {
      error.branchManagerUserCount = '';
    }
    // Checking employee user count
    if (!contractState?.employeeUserCount) {
      isValid = false;
      error.employeeUserCount = 'Enter employee user count';
    } else {
      error.employeeUserCount = '';
    }

    // Checking contract basic amount
    if (!contractState?.contractBasicAmount) {
      isValid = false;
      error.contractBasicAmount = 'Enter contract basic amount';
    } else {
      error.contractBasicAmount = '';
    }

    // Checking mou
    if (!contractState?.mouURL) {
      isValid = false;
      error.mouURL = 'Upload mou';
    } else {
      error.mouURL = '';
    }

    // UPDATE COMPANY ERROR
    updateContractError(error);
    return isValid;
  },

  // UPDATE CONTRACT STORE ERROR
  updateContractError: (value) => {
    const { contractState } = get();
    set({
      contractState: {
        ...contractState,
        error: value,
      },
    });
  },

  // CONTRACT UPSERT API
  upsertContract: async () => {
    try {
      const { contractState } = get();
      const {
        companyId,
        contractStartDate,
        contractEndDate,
        adminUserCount,
        locationManagerUserCount,
        branchManagerUserCount,
        employeeUserCount,
        contractBasicAmount,
        contractTotalAmount,
        mouURL,
        mouURLDetail,
      } = contractState;

      set({ upsertLoading: true });
      const data = {
        companyId: companyId ?? '',
        contractStartDate: contractStartDate
          ? moment(contractStartDate).format('yyyy-MM-DD')
          : '',
        contractEndDate: contractEndDate
          ? moment(contractEndDate).format('yyyy-MM-DD')
          : '',
        adminUserCount: adminUserCount ? parseInt(adminUserCount) : 0,
        locationManagerUserCount: locationManagerUserCount
          ? parseInt(locationManagerUserCount)
          : 0,
        branchManagerUserCount: branchManagerUserCount
          ? parseInt(branchManagerUserCount)
          : 0,
        employeeUserCount: employeeUserCount ? parseInt(employeeUserCount) : 0,
        contractBasicAmount: contractBasicAmount ?? 0,
        contractTotalAmount: contractTotalAmount ?? 0,
        mouURL: mouURL ?? '',
        mouURLDetail: mouURLDetail ?? {},
      };

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/contract/upsertContract`,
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

  // CLEAR CONTRACT STORE EDIT FORM
  clearEditContractData: () => {
    const { contractState } = get();
    set({
      contractState: {
        ...contractState,
        companyContractId: '',
        companyId: '',
        contractStartDate: '',
        contractEndDate: '',
        adminUserCount: null,
        locationManagerUserCount: null,
        branchManagerUserCount: null,
        employeeUserCount: null,
        contractBasicAmount: '',
        contractTotalAmount: '',
        mouURL: '',
        mouURLDetail: {},
        error: {
          companyId: '',
          contractStartDate: '',
          contractEndDate: '',
          adminUserCount: '',
          locationManagerUserCount: '',
          branchManagerUserCount: '',
          employeeUserCount: '',
          contractBasicAmount: '',
          mouURL: '',
        },
      },
    });
  },

  // DELETE CONTRACT
  deleteContract: async (contractId) => {
    try {
      set({ deleteLoading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/contract/deleteContract`,
        {
          contractId: contractId,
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
}));
