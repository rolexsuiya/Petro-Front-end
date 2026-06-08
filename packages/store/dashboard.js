/* eslint-disable no-unused-vars */
import { log } from '@petroleum/logger';
import { queryClient } from '@petroleum/utils';
import { toast } from 'react-hot-toast';
import { create } from 'zustand';

export const useDashboard = create((set, get) => ({
  dashboardState: {
    workingHourFilter: {
      // Date filter
      dummyFilterDurationId: '',
      filterDurationId: '',

      dummyFilterFromDate: '',
      filterFromDate: '',
      dummyFilterToDate: '',
      filterToDate: '',

      dummyFilterCompanyId: '',
      filterCompanyId: '',
      dummyFilterLocationId: '',
      filterLocationId: '',
      dummyFilterBranchId: '',
      filterBranchId: '',
      dummyFilterEmployeeId: '',
      filterEmployeeId: '',
    },
    collectedAmountFilter: {
      // Date filter
      dummyFilterDurationId: '',
      filterDurationId: '',

      dummyFilterFromDate: '',
      filterFromDate: '',
      dummyFilterToDate: '',
      filterToDate: '',

      dummyFilterCompanyId: '',
      filterCompanyId: '',
      dummyFilterLocationId: '',
      filterLocationId: '',
      dummyFilterBranchId: '',
      filterBranchId: '',
      dummyFilterEmployeeId: '',
      filterEmployeeId: '',
    },
    priceFilter: {
      dummyFilterCompanyId: '',
      filterCompanyId: '',
      dummyFilterLocationId: '',
      filterLocationId: '',
    },
    fuelStockStatsData: [],
    fuelStockFilter: {
      dummyFilterCompanyId: '',
      filterCompanyId: '',
      dummyFilterLocationId: '',
      filterLocationId: '',
      dummyFilterBranchId: '',
      filterBranchId: '',
    },
    pumpFilter: {
      dummyFilterCompanyId: '',
      filterCompanyId: '',
      dummyFilterLocationId: '',
      filterLocationId: '',
      dummyFilterBranchId: '',
      filterBranchId: '',
    },
    workingHourData: {
      data: [],
      name: [],
      value: [],
    },
    collectedAmountData: {
      data: [],
      name: [],
      value: [],
    },
  },
  loading: null,
  workingHourLoading: null,
  collectedAmountLoading: null,
  pumpLoading: null,
  priceDataLoading: null,
  error: null,

  updateDashboardData: (key, value) => {
    const { dashboardState } = get();
    set({
      dashboardState: {
        ...dashboardState,
        [key]: value,
      },
    });
  },

  updateWorkingHourFilterDashboardData: (key, value) => {
    const { dashboardState } = get();
    const { workingHourFilter } = dashboardState;
    set({
      dashboardState: {
        ...dashboardState,
        workingHourFilter: {
          ...workingHourFilter,
          [key]: value,
        },
      },
    });
  },

  clearDummyWorkingHourFilterDashboardData: () => {
    const { dashboardState } = get();
    const { workingHourFilter } = dashboardState;
    set({
      dashboardState: {
        ...dashboardState,
        workingHourFilter: {
          ...workingHourFilter,
          dummyFilterDurationId: '',

          dummyFilterFromDate: '',
          dummyFilterToDate: '',

          dummyFilterCompanyId: '',
          dummyFilterLocationId: '',
          dummyFilterBranchId: '',
          dummyFilterEmployeeId: '',
        },
      },
    });
  },

  updatePumpFilterDashboardData: (key, value) => {
    const { dashboardState } = get();
    const { pumpFilter } = dashboardState;
    set({
      dashboardState: {
        ...dashboardState,
        pumpFilter: {
          ...pumpFilter,
          [key]: value,
        },
      },
    });
  },

  updateFuelStockFilterDashboardData: (key, value) => {
    const { dashboardState } = get();
    const { fuelStockFilter } = dashboardState;
    set({
      dashboardState: {
        ...dashboardState,
        fuelStockFilter: {
          ...fuelStockFilter,
          [key]: value,
        },
      },
    });
  },

  clearDummyPumpFilterDashboardData: () => {
    const { dashboardState } = get();
    const { pumpFilter } = dashboardState;
    set({
      dashboardState: {
        ...dashboardState,
        pumpFilter: {
          ...pumpFilter,
          dummyFilterCompanyId: '',
          dummyFilterLocationId: '',
          dummyFilterBranchId: '',
        },
      },
    });
  },

  clearDummyPriceFilterDashboardData: () => {
    const { dashboardState } = get();
    const { pumpFilter } = dashboardState;
    set({
      dashboardState: {
        ...dashboardState,
        pumpFilter: {
          ...pumpFilter,
          dummyFilterCompanyId: '',
          dummyFilterLocationId: '',
          dummyFilterBranchId: '',
        },
      },
    });
  },

  clearDummyFuelStockFilterDashboardData: () => {
    const { dashboardState } = get();
    const { fuelStockFilter } = dashboardState;
    set({
      dashboardState: {
        ...dashboardState,
        fuelStockFilter: {
          ...fuelStockFilter,
          dummyFilterCompanyId: '',
          dummyFilterLocationId: '',
          dummyFilterBranchId: '',
        },
      },
    });
  },

  updateCollectedAmountFilterDashboardData: (key, value) => {
    const { dashboardState } = get();
    const { collectedAmountFilter } = dashboardState;
    set({
      dashboardState: {
        ...dashboardState,
        collectedAmountFilter: {
          ...collectedAmountFilter,
          [key]: value,
        },
      },
    });
  },

  clearDummyCollectedAmountFilterDashboardData: () => {
    const { dashboardState } = get();
    const { collectedAmountFilter } = dashboardState;
    set({
      dashboardState: {
        ...dashboardState,
        collectedAmountFilter: {
          ...collectedAmountFilter,
          dummyFilterDurationId: '',

          dummyFilterFromDate: '',
          dummyFilterToDate: '',

          dummyFilterCompanyId: '',
          dummyFilterLocationId: '',
          dummyFilterBranchId: '',
          dummyFilterEmployeeId: '',
        },
      },
    });
  },

  updatePriceFilterDashboardData: (key, value) => {
    const { dashboardState } = get();
    const { priceFilter } = dashboardState;
    set({
      dashboardState: {
        ...dashboardState,
        priceFilter: {
          ...priceFilter,
          [key]: value,
        },
      },
    });
  },

  clearDummyPriceFilterDashboardData: () => {
    const { dashboardState } = get();
    const { priceFilter } = dashboardState;
    set({
      dashboardState: {
        ...dashboardState,
        priceFilter: {
          ...priceFilter,
          dummyFilterCompanyId: '',
          dummyFilterLocationId: '',
        },
      },
    });
  },

  clearPriceFilterDashboardData: () => {
    const { dashboardState } = get();
    const { priceFilter } = dashboardState;
    set({
      dashboardState: {
        ...dashboardState,
        priceFilter: {
          ...priceFilter,
          dummyFilterCompanyId: '',
          filterCompanyId: '',
          dummyFilterLocationId: '',
          filterLocationId: '',
        },
      },
    });
  },

  getCreditCustomerCount: async () => {
    try {
      const { dashboardState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/dashboard/getCreditCustomerCount',
        'post',
        {},
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          dashboardState: {
            ...dashboardState,
            creditCustomerCount: data?.creditCustomerCount,
            activeCreditCustomerCount: data?.activeCreditCustomerCount,
            overDueCreditCustomerCount: data?.overDueCreditCustomerCount,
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

  getCompanyContractCount: async () => {
    try {
      const { dashboardState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/dashboard/getCompanyContractCount',
        'post',
        {},
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          dashboardState: {
            ...dashboardState,
            companyCount: data?.companyCount,
            contractCount: data?.contractCount,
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

  getUserCount: async () => {
    try {
      const { dashboardState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/dashboard/getUserCount',
        'post',
        {},
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          dashboardState: {
            ...dashboardState,
            adminUserCount: data?.adminUserCount ?? 0,
            locationManagerUserCount: data?.locationManagerUserCount ?? 0,
            branchManagerUserCount: data?.branchManagerUserCount ?? 0,
            employeeUserCount: data?.employeeUserCount ?? 0,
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

  getLocationBranchCount: async () => {
    try {
      const { dashboardState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/dashboard/getLocationBranchCount',
        'post',
        {},
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          dashboardState: {
            ...dashboardState,
            locationCount: data?.locationCount,
            branchCount: data?.branchCount,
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

  getPumpCount: async (payloadData) => {
    try {
      const { dashboardState } = get();
      set({ pumpLoading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/dashboard/getPumpCount',
        'post',
        { ...payloadData },
      ]);
      if (status?.code === 200) {
        set({
          pumpLoading: false,
          dashboardState: {
            ...dashboardState,
            pumpData: {
              totalPumpCount: data?.totalPumpCount ?? 0,
              data: data?.pumpData,
              name: data?.pumpData?.map((item) => item?.name),
              value: data?.pumpData?.map((item) => parseInt(item?.count, 10)),
            },
            pumpFilter: {
              dummyFilterCompanyId: '',
              filterCompanyId: payloadData?.companyId ?? '',
              dummyFilterLocationId: '',
              filterLocationId: payloadData?.locationId ?? '',
              dummyFilterBranchId: '',
              filterBranchId: payloadData?.branchId ?? '',
            },
          },
        });
      } else {
        set({ pumpLoading: false });
      }
      return status?.code;
    } catch (error) {
      set({ pumpLoading: false });
      log('error', error);
      return toast.error(
        error?.response?.data?.status?.message ??
          error?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  getPriceDataByLocationId: async (locationId) => {
    try {
      const { dashboardState } = get();
      const { priceFilter } = dashboardState;
      set({ priceDataLoading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/price/getPriceByLocationId',
        'post',
        { locationId: locationId },
      ]);
      if (status?.code === 200) {
        set({
          priceDataLoading: false,
          dashboardState: {
            ...dashboardState,
            priceData: {
              data: data?.priceData,
            },
            priceFilter: {
              dummyFilterCompanyId: '',
              filterCompanyId: priceFilter?.dummyFilterCompanyId ?? '',
              dummyFilterLocationId: '',
              filterLocationId: priceFilter?.dummyFilterLocationId ?? '',
            },
          },
        });
      }
      set({ priceDataLoading: false });
    } catch (error) {
      set({ priceDataLoading: false });
      log('error', error);
      return toast.error(
        error?.response?.data?.status?.message ??
          error?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  getFuelStockData: async (payloadData) => {
    try {
      const { dashboardState } = get();
      const { fuelStockFilter } = dashboardState;
      set({ priceDataLoading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/dashboard/getFuelStockStatsData',
        'post',
        { ...payloadData },
      ]);
      if (status?.code === 200) {
        set({
          priceDataLoading: false,
          dashboardState: {
            ...dashboardState,
            fuelStockStatsData: [
              {
                name: 'Petrol',
                available: data?.fuelStockStatsData?.availablePetrol,
                tankMaximumCapacity:
                  data?.fuelStockStatsData?.petrolTankMaximumCapacity,
                percentage: Math.max(
                  (
                    (data?.fuelStockStatsData?.availablePetrol /
                      data?.fuelStockStatsData?.petrolTankMaximumCapacity) *
                    100
                  ).toFixed(2),
                  0,
                ),
              },
              {
                name: 'Speed Petrol',
                available: data?.fuelStockStatsData?.availableSpeedPetrol,
                tankMaximumCapacity:
                  data?.fuelStockStatsData?.speedPetrolTankMaximumCapacity,
                percentage: Math.max(
                  (
                    (data?.fuelStockStatsData?.availableSpeedPetrol /
                      data?.fuelStockStatsData
                        ?.speedPetrolTankMaximumCapacity) *
                    100
                  ).toFixed(2),
                  0,
                ),
              },
              {
                name: 'Diesel',
                available: data?.fuelStockStatsData?.availableDiesel,
                tankMaximumCapacity:
                  data?.fuelStockStatsData?.dieselTankMaximumCapacity,
                percentage: Math.max(
                  (
                    (data?.fuelStockStatsData?.availableDiesel /
                      data?.fuelStockStatsData?.dieselTankMaximumCapacity) *
                    100
                  ).toFixed(2),
                  0,
                ),
              },
              {
                name: 'LPG Gas',
                available: data?.fuelStockStatsData?.availableLpgGas,
                tankMaximumCapacity:
                  data?.fuelStockStatsData?.lpgGasTankMaximumCapacity,
                percentage: Math.max(
                  (
                    (data?.fuelStockStatsData?.availableLpgGas /
                      data?.fuelStockStatsData?.lpgGasTankMaximumCapacity) *
                    100
                  ).toFixed(2),
                  0,
                ),
              },
              {
                name: 'CNG Gas',
                available: data?.fuelStockStatsData?.availableCngGas,
                tankMaximumCapacity:
                  data?.fuelStockStatsData?.cngGasTankMaximumCapacity,
                percentage: Math.max(
                  (
                    (data?.fuelStockStatsData?.availableCngGas /
                      data?.fuelStockStatsData?.cngGasTankMaximumCapacity) *
                    100
                  ).toFixed(2),
                  0,
                ),
              },
              {
                name: 'Oil',
                available: data?.fuelStockStatsData?.availableOil,
                tankMaximumCapacity:
                  data?.fuelStockStatsData?.oilTankMaximumCapacity,
                percentage: Math.max(
                  (
                    (data?.fuelStockStatsData?.availableOil /
                      data?.fuelStockStatsData?.oilTankMaximumCapacity) *
                    100
                  ).toFixed(2),
                  0,
                ),
              },
            ],
            fuelStockFilter: {
              dummyFilterCompanyId: '',
              filterCompanyId: fuelStockFilter?.dummyFilterCompanyId ?? '',
              dummyFilterLocationId: '',
              filterLocationId: fuelStockFilter?.dummyFilterLocationId ?? '',
              dummyFilterBranchId: '',
              filterBranchId: fuelStockFilter?.dummyFilterBranchId ?? '',
            },
          },
        });
      }
      set({ priceDataLoading: false });
    } catch (error) {
      set({ priceDataLoading: false });
      log('error', error);
      return toast.error(
        error?.response?.data?.status?.message ??
          error?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  getWorkingHourData: async (payloadData) => {
    try {
      const { dashboardState } = get();
      const { workingHourFilter } = dashboardState;
      set({ workingHourLoading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/dashboard/getWorkingHourData',
        'post',
        { ...payloadData },
      ]);
      if (status?.code === 200) {
        set({
          workingHourLoading: false,
          dashboardState: {
            ...dashboardState,
            workingHourData: {
              data: data?.workingHourData,
              name: data?.workingHourData?.map((item) => item?.key),
              value: data?.workingHourData?.map((item) => item?.value),
              totalWorkingHours: data?.workingHourData?.reduce(
                (sum, item) => sum + item?.value,
                0,
              ),
            },
            workingHourFilter: {
              ...workingHourFilter,
              dummyFilterDurationId: '',
              filterDurationId: payloadData?.duration ?? '',

              dummyFilterFromDate: '',
              filterFromDate: payloadData?.fromDate ?? '',
              dummyFilterToDate: '',
              filterToDate: payloadData?.toDate ?? '',

              dummyFilterCompanyId: '',
              filterCompanyId: payloadData?.companyId ?? '',
              dummyFilterLocationId: '',
              filterLocationId: payloadData?.locationId ?? '',
              dummyFilterBranchId: '',
              filterBranchId: payloadData?.branchId ?? '',
              dummyFilterEmployeeId: '',
              filterEmployeeId: payloadData?.employeeId ?? '',
            },
          },
        });
      } else {
        set({
          workingHourLoading: false,
        });
      }
      return status?.code;
    } catch (error) {
      set({ workingHourLoading: false });
      log('error', error);
      return toast.error(
        error?.response?.data?.status?.message ??
          error?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  getCollectedAmountData: async (payloadData) => {
    try {
      const { dashboardState } = get();
      const { collectedAmountFilter } = dashboardState;
      set({ collectedAmountLoading: true });

      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/dashboard/getCollectedAmountData',
        'post',
        { ...payloadData },
      ]);

      if (status?.code === 200) {
        set({
          collectedAmountLoading: false,
          dashboardState: {
            ...dashboardState,
            collectedAmountData: {
              data: data?.collectedAmountData,
              name: data?.collectedAmountData?.map((item) => item?.key),
              value: data?.collectedAmountData?.map((item) => item?.value),
              totalSales: data?.collectedAmountData?.reduce(
                (sum, item) => sum + item?.value,
                0,
              ),
            },
            collectedAmountFilter: {
              ...collectedAmountFilter,
              dummyFilterDurationId: '',
              filterDurationId: payloadData?.duration ?? '',

              dummyFilterFromDate: '',
              filterFromDate: payloadData?.fromDate ?? '',
              dummyFilterToDate: '',
              filterToDate: payloadData?.toDate ?? '',

              dummyFilterCompanyId: '',
              filterCompanyId: payloadData?.companyId ?? '',
              dummyFilterLocationId: '',
              filterLocationId: payloadData?.locationId ?? '',
              dummyFilterBranchId: '',
              filterBranchId: payloadData?.branchId ?? '',
              dummyFilterEmployeeId: '',
              filterEmployeeId: payloadData?.employeeId ?? '',
            },
          },
        });
      } else {
        set({ collectedAmountLoading: false });
      }
      return status?.code;
    } catch (error) {
      set({ collectedAmountLoading: false });
      log('error', error);
      return toast.error(
        error?.response?.data?.status?.message ??
          error?.message ??
          'Something went wrong please try again!',
      );
    }
  },
}));
