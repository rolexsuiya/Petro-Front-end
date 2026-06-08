/* eslint-disable no-unused-vars */
import { envConfig } from '@petroleum/config';
import { log } from '@petroleum/logger';
import { httpRequest, queryClient } from '@petroleum/utils';
import { toast } from 'react-hot-toast';
import { create } from 'zustand';

export const useCompany = create((set, get) => ({
  companyState: {
    offset: 0,
    limit: 10,
    search: '',
    companyData: [],
    totalCompanyDataCount: 0,
    companyName: '',
    companyAddress: '',
    companyLogo: '',
    companyLogoDetail: {},
    id: '',
    error: {
      companyName: '',
      companyAddress: '',
    },
    deleteCompanyData: {
      companyName: '',
      companyId: '',
    },
  },
  loading: null,
  upsertLoading: null,
  deleteLoading: null,
  error: null,

  // UPDATE STORE DATA
  updateCompanyData: (key, value) => {
    const { companyState } = get();
    set({
      companyState: {
        ...companyState,
        [key]: value,
      },
    });
  },

  updateCompayLogo: (companyLogo, companyLogoDetail) => {
    const { companyState } = get();
    set({
      companyState: {
        ...companyState,
        companyLogo,
        companyLogoDetail,
      },
    });
  },

  setEditCompanyData: (data) => {
    const { companyState } = get();
    set({
      companyState: {
        ...companyState,
        companyName: data?.companyName ?? '',
        companyAddress: data?.companyAddress ?? '',
        companyLogo: data?.companyLogo ?? '',
        companyLogoDetail: data?.companyLogoDetail ?? '',
        id: data?.id ?? '',
        error: {
          companyName: '',
          companyAddress: '',
        },
      },
    });
  },

  clearEditCompanyData: () => {
    const { companyState } = get();
    set({
      companyState: {
        ...companyState,
        companyName: '',
        companyAddress: '',
        companyLogo: '',
        companyLogoDetail: {},
        id: '',
        error: {
          companyName: '',
          companyAddress: '',
        },
      },
    });
  },

  updateCompanyError: (value) => {
    const { companyState } = get();
    set({
      companyState: {
        ...companyState,
        error: value,
      },
    });
  },

  isIamValidToSave: () => {
    const { companyState, updateCompanyError } = get();

    const companyStateCopy = JSON.parse(JSON.stringify(companyState));

    let isValid = true;
    const error = companyStateCopy?.error;

    // Checking company name
    if (!companyState?.companyName) {
      isValid = false;
      error.companyName = 'Enter company name';
    } else {
      error.companyName = '';
    }

    // Checking company address
    if (!companyState?.companyAddress) {
      isValid = false;
      error.companyAddress = 'Enter company address';
    } else {
      error.companyAddress = '';
    }

    // UPDATE COMPANY ERROR
    updateCompanyError(error);
    return isValid;
  },

  getCompanyData: async (offset, limit, search, isScroll) => {
    try {
      const { companyState } = get();
      const { companyData } = companyState;
      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/company/getAllCompany',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          search: search ?? '',
        },
      ]);
      if (status?.code === 200) {
        return set({
          loading: false,
          companyState: {
            ...companyState,
            companyData: isScroll
              ? [...companyData, ...data?.companyData]
              : (data?.companyData ?? []),
            totalCompanyDataCount: data?.count ?? 0,
            offset: offset ?? 0,
            limit: limit ?? 10,
            search: search ?? '',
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

  upsertCompany: async () => {
    try {
      const { companyState } = get();
      const {
        companyName,
        companyAddress,
        companyLogo,
        id,
        companyLogoDetail,
      } = companyState;

      set({ upsertLoading: true });
      const data = {
        id: id ?? '',
        companyName: companyName ?? '',
        companyAddress: companyAddress ?? '',
        companyLogo: companyLogo ?? '',
        companyLogoDetail: companyLogoDetail ?? {},
      };

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/company/upsertCompany`,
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

  deleteCompany: async (companyId) => {
    try {
      set({ deleteLoading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/company/deleteCompany`,
        {
          companyId: companyId,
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
  companyStatusChange: async (companyId, status) => {
    try {
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/company/upsertCompanyStatus`,
        {
          companyId: companyId,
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
