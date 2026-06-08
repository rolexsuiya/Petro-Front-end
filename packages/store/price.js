/* eslint-disable no-unused-vars */
import { envConfig } from '@petroleum/config';
import { log } from '@petroleum/logger';
import { httpRequest, queryClient } from '@petroleum/utils';
import { toast } from 'react-hot-toast';
import { create } from 'zustand';
import { useMaster } from './master';

export const usePrice = create((set, get) => ({
  priceState: {
    offset: 0,
    limit: 10,
    search: '',
    dummyFilterCompanyId: '',
    filterCompanyId: '',
    dummyFilterLocationId: '',
    filterLocationId: '',
    priceData: [],
    totalPriceDataCount: 0,
    companyId: '',
    compnayName: '',
    locationId: '',
    locationName: '',
    fuelTypeId: '',
    initialPrice: 0,
    updatedPrice: 0,
    priceDifference: 0,
    id: '',
    error: {
      companyId: '',
      locationId: '',
      fuelTypeId: '',
      updatedPrice: '',
    },
  },
  loading: null,
  upsertLoading: null,
  error: null,

  updatePriceData: (key, value) => {
    const { priceState } = get();
    const { initialPrice } = priceState;
    if (key === 'updatedPrice') {
      let difference = (value - initialPrice)?.toFixed(2);
      set({
        priceState: {
          ...priceState,
          [key]: value,
          priceDifference: difference ?? 0,
        },
      });
    } else if (key === 'dummyFilterCompanyId') {
      set({
        priceState: {
          ...priceState,
          [key]: value,
          dummyFilterLocationId: '',
        },
      });
    } else {
      set({
        priceState: {
          ...priceState,
          [key]: value,
        },
      });
    }
  },

  updatePriceDummyFilterData: () => {
    const { priceState } = get();
    set({
      priceState: {
        ...priceState,
        dummyFilterCompanyId: '',
        dummyFilterLocationId: '',
      },
    });
  },

  setEditPriceData: async (data) => {
    const { priceState } = get();

    const { getPumpTypeMasterData } = useMaster.getState();

    await getPumpTypeMasterData('dropDownData', 'shortName');
    set({
      priceState: {
        ...priceState,
        companyId: data?.companyId ?? '',
        companyName: data?.companyName ?? '',
        locationId: data?.locationId ?? '',
        locationName: data?.locationName ?? '',
        id: data?.id ?? '',
        error: {
          companyId: '',
          locationId: '',
          fuelTypeId: '',
          updatedPrice: '',
        },
      },
    });
  },

  clearEditPriceData: () => {
    const { priceState } = get();
    set({
      priceState: {
        ...priceState,
        companyId: '',
        companyName: '',
        locationId: '',
        locationName: '',
        fuelTypeId: '',
        initialPrice: 0,
        updatedPrice: 0,
        priceDifference: 0,
        id: '',
        error: {
          companyId: '',
          locationId: '',
          fuelTypeId: '',
          updatedPrice: '',
        },
      },
    });
  },

  updatePriceError: (value) => {
    const { priceState } = get();
    set({
      priceState: {
        ...priceState,
        error: value,
      },
    });
  },

  isIamValidToSave: () => {
    const { priceState, updatePriceError } = get();

    const priceStateCopy = JSON.parse(JSON.stringify(priceState));

    let isValid = true;
    const error = priceStateCopy?.error;

    // Checking fuel type
    if (!priceState?.fuelTypeId) {
      isValid = false;
      error.fuelTypeId = 'Select fuel type';
    } else {
      error.fuelTypeId = '';
    }

    // Checking fuel price
    if (!priceState?.updatedPrice) {
      isValid = false;
      error.updatedPrice = 'Enter price';
    } else {
      error.updatedPrice = '';
    }

    // UPDATE BRANCH ERROR
    updatePriceError(error);
    return isValid;
  },

  getPriceData: async (
    offset,
    limit,
    search,
    companyId,
    locationId,
    isScroll,
  ) => {
    try {
      const { priceState } = get();
      const { priceData } = priceState;

      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/price/getAllPrice',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          search: search ?? '',
          companyId: companyId ?? '',
          locationId: locationId ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          priceState: {
            ...priceState,
            priceData: isScroll
              ? [...priceData, ...data?.priceData]
              : (data?.priceData ?? []),
            totalPriceDataCount: data?.count ?? 0,
            offset: offset ?? 0,
            limit: limit ?? 10,
            search: search ?? '',
            dummyFilterCompanyId: '',
            filterCompanyId: companyId ?? '',
            dummyFilterLocationId: '',
            filterLocationId: locationId ?? '',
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

  getPriceDataByFuelType: async (fuelTypeId, locationId) => {
    try {
      const { priceState } = get();
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/price/getPriceDataByFuelType',
        'post',
        {
          fuelTypeId: fuelTypeId ?? 0,
          locationId: locationId ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          priceState: {
            ...priceState,
            fuelTypeId: fuelTypeId ?? 0,
            initialPrice: data?.fuelPrice ?? 0,
            updatedPrice: data?.fuelPrice ?? 0,
            priceDifference: 0,
          },
        });
      } else {
        set({
          priceState: {
            ...priceState,
            fuelTypeId: fuelTypeId ?? 0,
            initialPrice: 0,
            updatedPrice: 0,
            priceDifference: 0,
          },
        });
      }
      return status?.code;
    } catch (error) {
      log('error', error);
      return toast.error(
        error?.response?.data?.status?.message ??
          error?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  upsertPrice: async () => {
    try {
      const { priceState } = get();
      const {
        locationId,
        fuelTypeId,
        initialPrice,
        updatedPrice,
        priceDifference,
        id,
      } = priceState;

      set({ upsertLoading: true });
      const data = {
        id: id ?? '',
        locationId: locationId ?? '',
        fuelTypeId: fuelTypeId ?? 0,
        initialPrice: initialPrice ?? 0,
        updatedPrice: Number(updatedPrice) ?? 0,
        priceDifference: Number(priceDifference) ?? 0,
      };

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/price/upsertPrice`,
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
}));
