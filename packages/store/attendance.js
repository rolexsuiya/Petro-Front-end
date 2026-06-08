import { log } from '@petroleum/logger';
import { queryClient, roleNameConstruct, showRolename } from '@petroleum/utils';
import toast from 'react-hot-toast';
import { create } from 'zustand';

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

export const ConstructAttendanceEmployeeData = (data) => {
  let obj = {
    totalAmountSum: data?.employeeAttendanceDataResults?.totalAmountSum ?? '',
    totalWorkingHoursInSecs:
      data?.employeeAttendanceDataResults?.totalWorkingHoursInSecs ?? '',

    userProfileId: data?.userData?.id ?? '',
    userProfileName: data?.userData?.name ?? '',
    profilePicture: data?.userData?.profilePicture ?? '',

    companyName: data?.userData?.companyName ?? '',
    locationName: data?.userData?.locationName ?? '',
    branchName: data?.userData?.branchName ?? '',
    countryCode: data?.userData?.countryCode ?? '',
    mobileNumber: data?.userData?.mobileNumber ?? '',

    roleName: data?.userData?.roleName
      ? roleNameConstruct(data?.userData?.roleName)
      : '',
    roleNameData: data?.userData?.roleName,
    statusName: data?.userData?.statusName ?? '',
    createdAt: data?.userData?.createdAt ?? '',
    updatedAt: data?.userData?.updatedAt ?? '',
  };
  return obj;
};

export const useAttendance = create((set, get) => ({
  attendanceState: {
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
    fromDate: '',
    toDate: '',

    attendancePage: {
      offset: 0,
      limit: 10,
      search: '',
      fromDate: '',
      toDate: '',
      employeeData: {},
      attendanceData: [],
      totalAttendanceDataCount: 0,
    },

    overAllStatsData: [],
    totalAttendanceStatsDataCount: 0,

    overAllStatsDataRoleWise: [],
  },
  loading: null,
  attendanceDataLoading: null,
  attendanceOverAllStatsRoleWiseLoading: null,
  error: null,

  updateAttendanceData: (key, value) => {
    const { attendanceState } = get();
    set({
      attendanceState: {
        ...attendanceState,
        [key]: value,
      },
    });
  },

  clearAttendancePageData: () => {
    const { attendanceState } = get();
    set({
      attendanceState: {
        ...attendanceState,
        attendancePage: {
          offset: 0,
          limit: 10,
          search: '',
          fromDate: '',
          toDate: '',
          employeeData: {},
          attendanceData: [],
          totalAttendanceDataCount: 0,
        },
      },
    });
  },

  getAttendanceStatsData: async (
    offset,
    limit,
    search,
    companyId,
    locationId,
    branchId,
    employeeId,
    fromDate,
    toDate,
    isScroll,
  ) => {
    try {
      const { attendanceState } = get();
      const { overAllStatsData } = attendanceState;

      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/attendance/overAllStats',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          search: search ?? '',
          companyId: companyId ?? '',
          locationId: locationId ?? '',
          branchId: branchId ?? '',
          employeeId: employeeId ?? '',
          fromDate: fromDate ?? '',
          toDate: toDate ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          attendanceState: {
            ...attendanceState,
            overAllStatsData: isScroll
              ? [...overAllStatsData, ...data?.overAllStatsData]
              : (data?.overAllStatsData ?? []),
            totalAttendanceStatsDataCount: data?.count ?? 0,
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
            fromDate: fromDate ?? '',
            toDate: toDate ?? '',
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

  getAttendanceStatsDataRoleWise: async (employeeId, fromDate, toDate) => {
    try {
      const { attendanceState } = get();

      set({ attendanceOverAllStatsRoleWiseLoading: true });

      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/attendance/overAllStatsRoleWise',
        'post',
        {
          employeeId: employeeId ?? '',
          fromDate: fromDate ?? '',
          toDate: toDate ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          attendanceOverAllStatsRoleWiseLoading: false,
          attendanceState: {
            ...attendanceState,
            overAllStatsDataRoleWise:
              Array.isArray(data?.overAllStatsData) &&
              data?.overAllStatsData?.length > 0
                ? data?.overAllStatsData
                : [],
          },
        });
      } else {
        set({ attendanceOverAllStatsRoleWiseLoading: false });
      }
      return data?.overAllStatsData;
    } catch (error) {
      set({ attendanceOverAllStatsRoleWiseLoading: false });
      log('error', error);
      return toast.error(
        error?.response?.data?.status?.message ??
          error?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  getEmployeeDataById: async (fromDate, toDate, employeeId) => {
    try {
      const { attendanceState } = get();
      const { attendancePage } = attendanceState;

      set({ attendanceDataLoading: true });

      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/attendance/getAllAttendanceEmployeeData',
        'post',
        {
          fromDate: fromDate ?? '',
          toDate: toDate ?? '',
          employeeId: employeeId ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          // attendanceDataLoading: false,
          attendanceState: {
            ...attendanceState,
            attendancePage: {
              ...attendancePage,
              employeeData: ConstructAttendanceEmployeeData(data),
            },
          },
        });
        return status?.code;
      } else {
        set({ attendanceDataLoading: false });
        return status?.code;
      }
    } catch (error) {
      set({ attendanceDataLoading: false });
      log('error', error);
      return toast.error(
        error?.response?.data?.status?.message ??
          error?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  getAttendanceData: async (
    offset,
    limit,
    employeeId,
    fromDate,
    toDate,
    isScroll,
  ) => {
    try {
      const { attendanceState } = get();
      const { attendancePage } = attendanceState;
      const { attendanceData } = attendancePage;

      if (!isScroll) {
        set({ attendanceDataLoading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/attendance/getAllAttendanceData',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          employeeId: employeeId ?? '',
          fromDate: fromDate ?? '',
          toDate: toDate ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          attendanceDataLoading: false,
          attendanceState: {
            ...attendanceState,
            attendancePage: {
              ...attendancePage,
              attendanceData: isScroll
                ? [...attendanceData, ...data?.attendanceData]
                : (data?.attendanceData ?? []),
              totalAttendanceDataCount: data?.count ?? 0,
              offset: offset ?? 0,
              limit: limit ?? 10,
              fromDate: fromDate ?? '',
              toDate: toDate ?? '',
            },
          },
        });
      } else {
        set({ attendanceDataLoading: false });
      }
      return status?.code;
    } catch (error) {
      set({ attendanceDataLoading: false });
      log('error', error);
      return toast.error(
        error?.response?.data?.status?.message ??
          error?.message ??
          'Something went wrong please try again!',
      );
    }
  },
}));
