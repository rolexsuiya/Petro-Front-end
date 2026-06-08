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

export const constructData = (data) => {
  const transactionDetailsData = [];
  if (Array.isArray(data) && data?.length > 0) {
    data.map((val) => {
      transactionDetailsData.push({
        id: val?.id ?? '',
        vehicleNumber: val?.vehicleNumber ?? '',
        purchaseFuelTypeId: '',
        pumpNumber: '',
        pumpName: val?.purchaseFuel ?? '',
        fuelPrice: val?.purchaseFuelPricePerLtr ?? '',
        purchaseFuelQuantity: val?.purchaseFuelQuantity ?? '',
        purchaseAmount: val?.purchaseAmount ?? '',
        paymentAmount: val?.paymentAmount ?? '',
        fileUrlDetail: val?.fileUrlDetail ?? [],
      });
    });
  }
  return transactionDetailsData;
};

export const useCreditCustomer = create((set, get) => ({
  creditCustomerState: {
    offset: 0,
    limit: 10,
    search: '',
    statusId: 1,
    dummyFilterCompanyId: '',
    filterCompanyId: '',
    dummyFilterLocationId: '',
    filterLocationId: '',
    dummyFilterBranchId: '',
    filterBranchId: '',
    creditCustomerData: [],
    totalCreditCustomerDataCount: 0,
    // UPSERT CREDIT CUSTOMER
    creditCustomerId: '',
    name: '',
    countryCode: '',
    mobileNumber: '',
    emailId: '',
    address: '',
    creditLimit: '',
    dueDate: '',
    companyId: '',
    locationId: '',
    branchId: '',
    error: {
      name: '',
      countryCode: '',
      mobileNumber: '',
      emailId: '',
      creditLimit: '',
      dueDate: '',
      companyId: '',
      locationId: '',
      branchId: '',
    },
    // UPSERT CREDIT TRANSACTION LIST
    creditTransaction: {
      offset: 0,
      limit: 10,
      fromDate: '',
      toDate: '',
      transactionTypeInList: 0,
      creditTransactionData: [],
      totalCreditTransactionDataCount: 0,
      // UPSERT CREDIT TRANSACTION FORM
      transactionId: '',
      transactionType: 1,
      transactionDate: '',
      nextDueDate: '',
      error: {
        transactionType: '',
        transactionDate: '',
        nextDueDate: '',
      },
      totalAmount: 0,
      transactionDetails: [],
      transactionDeleteIndex: -1,
      transactionDetailDrawerData: {
        id: '',
        vehicleNumber: '',
        purchaseFuelTypeId: null,
        pumpNumber: '',
        pumpName: '',
        fuelPrice: null,
        purchaseFuelQuantity: null,
        purchaseAmount: null,
        paymentAmount: null,
        fileUrlDetail: null,
        error: {
          purchaseFuelTypeId: '',
          purchaseFuelQuantity: '',
          purchaseAmount: '',
          paymentAmount: '',
        },
      },
    },
  },
  loading: null,
  transactionListLoading: null,
  submitLoading: null,
  error: null,

  updateCreditCustomerData: (key, value) => {
    const { creditCustomerState } = get();

    if (key === 'mobileNumber') {
      set({
        creditCustomerState: {
          ...creditCustomerState,
          countryCode: value?.mobileCode,
          mobileNumber: value?.mobile,
        },
      });
    } else if (key === 'companyId') {
      set({
        creditCustomerState: {
          ...creditCustomerState,
          [key]: value,
          locationId: '',
          branchId: '',
        },
      });
    } else if (key === 'locationId') {
      set({
        creditCustomerState: {
          ...creditCustomerState,
          [key]: value,
          branchId: '',
        },
      });
    } else {
      set({
        creditCustomerState: {
          ...creditCustomerState,
          [key]: value,
        },
      });
    }
  },

  updateCreditTransactionData: (key, value, amountValue) => {
    const { creditCustomerState } = get();
    const { creditTransaction } = creditCustomerState;
    const { transactionType } = creditTransaction;

    if (key === 'transactionType') {
      set({
        creditCustomerState: {
          ...creditCustomerState,
          creditTransaction: {
            ...creditTransaction,
            transactionType: value === transactionType ? '' : value,
            totalAmount: 0,
            transactionDetails: [],
          },
        },
      });
    } else if (key === 'transactionDetails') {
      set({
        creditCustomerState: {
          ...creditCustomerState,
          creditTransaction: {
            ...creditTransaction,
            transactionDetails: value,
            totalAmount: amountValue,
          },
        },
      });
    } else {
      set({
        creditCustomerState: {
          ...creditCustomerState,
          creditTransaction: {
            ...creditTransaction,
            [key]: value,
          },
        },
      });
    }
  },

  clearCreditTransactionDrawerData: () => {
    const { creditCustomerState } = get();
    const { creditTransaction } = creditCustomerState;
    const { transactionDetailDrawerData } = creditTransaction;

    set({
      creditCustomerState: {
        ...creditCustomerState,
        creditTransaction: {
          ...creditTransaction,
          transactionDeleteIndex: -1,
          transactionDetailDrawerData: {
            ...transactionDetailDrawerData,
            id: '',
            vehicleNumber: '',
            purchaseFuelTypeId: null,
            pumpNumber: '',
            pumpName: '',
            fuelPrice: null,
            purchaseFuelQuantity: null,
            purchaseAmount: null,
            paymentAmount: null,
            fileUrlDetail: null,
            error: {
              purchaseFuelTypeId: '',
              purchaseFuelQuantity: '',
              purchaseAmount: '',
              paymentAmount: '',
            },
          },
        },
      },
    });
  },

  isIamValidToSaveAndUpdate: () => {
    const { creditCustomerState, updateCreditTransactionData } = get();
    const { creditTransaction } = creditCustomerState;

    const creditTransactionCopy = JSON.parse(JSON.stringify(creditTransaction));

    let isValid = true;
    const error = creditTransactionCopy?.error;
    // Checking transaction type
    if (!creditTransaction?.transactionType) {
      isValid = false;
      error.transactionType = 'Select transaction type';
    } else {
      error.transactionType = '';
    }

    // Checking transaction date
    if (!creditTransaction?.transactionDate) {
      isValid = false;
      error.transactionDate = 'Select transaction date';
    } else {
      error.transactionDate = '';
    }

    if (
      creditTransaction?.transactionType === 2 &&
      !creditTransaction?.nextDueDate
    ) {
      isValid = false;
      error.nextDueDate = 'Select next due date';
    } else {
      error.nextDueDate = '';
    }

    // UPDATE COMPANY ERROR
    updateCreditTransactionData('error', error);
    return isValid;
  },

  isIamValidToTransactionDetails: () => {
    const { creditCustomerState, updateTransactionDetailDrawerData } = get();
    const { creditTransaction } = creditCustomerState;
    const { transactionType, transactionDetailDrawerData } = creditTransaction;

    const transactionDetailDrawerDataCopy = JSON.parse(
      JSON.stringify(transactionDetailDrawerData),
    );

    let isValid = true;
    const error = transactionDetailDrawerDataCopy?.error;

    // Checking fuel type
    if (
      !transactionDetailDrawerData?.purchaseFuelTypeId &&
      transactionType === 1
    ) {
      isValid = false;
      error.purchaseFuelTypeId = 'Select fuel type';
    } else {
      error.purchaseFuelTypeId = '';
    }

    // Checking fuel quantity
    if (
      !transactionDetailDrawerData?.purchaseFuelQuantity &&
      transactionType === 1
    ) {
      isValid = false;
      error.purchaseFuelQuantity = 'Enter fuel quantity';
    } else {
      error.purchaseFuelQuantity = '';
    }

    // Checking purchase amount
    if (!transactionDetailDrawerData?.purchaseAmount && transactionType === 1) {
      isValid = false;
      error.purchaseAmount = 'Enter purchase amount';
    } else {
      error.purchaseAmount = '';
    }

    // Checking payment amount
    if (!transactionDetailDrawerData?.paymentAmount && transactionType === 2) {
      isValid = false;
      error.paymentAmount = 'Enter payment amount';
    } else {
      error.paymentAmount = '';
    }
    // UPDATE COMPANY ERROR
    updateTransactionDetailDrawerData('error', error);
    return isValid;
  },

  updateTransactionDetailDrawerData: async (
    key,
    value,
    priceValue,
    pumpNumber,
    pumpName,
  ) => {
    const { creditCustomerState } = get();
    const { creditTransaction } = creditCustomerState;
    const { transactionDetailDrawerData } = creditTransaction;

    if (key === 'purchaseFuelTypeId') {
      set({
        creditCustomerState: {
          ...creditCustomerState,
          creditTransaction: {
            ...creditTransaction,
            transactionDetailDrawerData: {
              ...transactionDetailDrawerData,
              [key]: value,
              fuelPrice: priceValue,
              pumpNumber: pumpNumber,
              pumpName: pumpName,
              purchaseAmount: null,
              purchaseFuelQuantity: null,
            },
          },
        },
      });
    } else if (key === 'purchaseAmount') {
      const { fuelPrice } = transactionDetailDrawerData;
      if (fuelPrice) {
        const getQuentity = await calculateFuelQuantity(value, fuelPrice);
        set({
          creditCustomerState: {
            ...creditCustomerState,
            creditTransaction: {
              ...creditTransaction,
              transactionDetailDrawerData: {
                ...transactionDetailDrawerData,
                purchaseAmount: value && value > 0 ? parseInt(value) : 0,
                purchaseFuelQuantity: getQuentity,
              },
            },
          },
        });
      } else {
        set({
          creditCustomerState: {
            ...creditCustomerState,
            creditTransaction: {
              ...creditTransaction,
              transactionDetailDrawerData: {
                ...transactionDetailDrawerData,
                amount: '',
              },
            },
          },
        });
        toast.error('Choose pump, before entering amount!');
      }
    } else {
      set({
        creditCustomerState: {
          ...creditCustomerState,
          creditTransaction: {
            ...creditTransaction,
            transactionDetailDrawerData: {
              ...transactionDetailDrawerData,
              [key]: value,
            },
          },
        },
      });
    }
  },

  clearCreditTransactionListData: () => {
    const { creditCustomerState } = get();
    const { creditTransaction } = { creditCustomerState };

    set({
      creditCustomerState: {
        ...creditCustomerState,
        creditTransaction: {
          ...creditTransaction,
          offset: 0,
          limit: 10,
          fromDate: '',
          toDate: '',
          transactionTypeInList: 0,
          creditTransactionData: [],
          totalCreditTransactionDataCount: 0,
        },
      },
    });
  },

  clearCreditCustomerDummyFilterData: (key) => {
    const { creditCustomerState } = get();
    if (key === 'company') {
      set({
        creditCustomerState: {
          ...creditCustomerState,
          dummyFilterLocationId: '',
          dummyFilterBranchId: '',
          dummyFilterEmployeeId: '',
        },
      });
    } else if (key === 'location') {
      set({
        creditCustomerState: {
          ...creditCustomerState,
          dummyFilterBranchId: '',
          dummyFilterEmployeeId: '',
        },
      });
    } else if (key === 'branch') {
      set({
        creditCustomerState: {
          ...creditCustomerState,
          dummyFilterEmployeeId: '',
        },
      });
    } else {
      set({
        creditCustomerState: {
          ...creditCustomerState,
          dummyFilterCompanyId: '',
          dummyFilterLocationId: '',
          dummyFilterBranchId: '',
          dummyFilterEmployeeId: '',
        },
      });
    }
  },

  getCreditCustomerData: async (
    offset,
    limit,
    search,
    companyId,
    locationId,
    branchId,
    statusId,
    isScroll,
  ) => {
    try {
      const { creditCustomerState } = get();
      const { creditCustomerData } = creditCustomerState;

      if (!isScroll) {
        set({ loading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/creditCustomer/getAllCreditCustomer',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          search: search ?? '',
          companyId: companyId ?? '',
          locationId: locationId ?? '',
          branchId: branchId ?? '',
          statusId: statusId ?? 1,
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          creditCustomerState: {
            ...creditCustomerState,
            creditCustomerData: isScroll
              ? [...creditCustomerData, ...data?.creditCustomerData]
              : (data?.creditCustomerData ?? []),
            totalCreditCustomerDataCount: data?.count ?? 0,
            offset: offset ?? 0,
            limit: limit ?? 10,
            search: search ?? '',
            statusId: statusId ?? 1,
            dummyFilterCompanyId: '',
            filterCompanyId: companyId ?? '',
            dummyFilterLocationId: '',
            filterLocationId: locationId ?? '',
            dummyFilterBranchId: '',
            filterBranchId: branchId ?? '',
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

  clearCreditCustomerData: () => {
    const { creditCustomerState } = get();
    set({
      creditCustomerState: {
        ...creditCustomerState,
        // UPSERT CREDIT CUSTOMER
        creditCustomerId: '',
        name: '',
        countryCode: '',
        mobileNumber: '',
        emailId: '',
        address: '',
        creditLimit: '',
        dueDate: '',
        companyId: '',
        locationId: '',
        branchId: '',
        error: {
          name: '',
          countryCode: '',
          mobileNumber: '',
          emailId: '',
          address: '',
          creditLimit: '',
          dueDate: '',
          companyId: '',
          locationId: '',
          branchId: '',
        },
      },
    });
  },

  clearCreditTransactionDetail: () => {
    const { creditCustomerState } = get();
    const { creditTransaction } = creditCustomerState;
    set({
      creditCustomerState: {
        ...creditCustomerState,
        creditTransaction: {
          ...creditTransaction,
          // UPSERT CREDIT TRANSACTION FORM
          transactionType: 1,
          transactionDate: '',
          nextDueDate: '',
          error: {
            transactionType: '',
            transactionDate: '',
            nextDueDate: '',
          },
          totalAmount: 0,
          transactionDetails: [],
          transactionDeleteIndex: -1,
          transactionDetailDrawerData: {
            id: '',
            vehicleNumber: '',
            purchaseFuelTypeId: null,
            pumpNumber: '',
            pumpName: '',
            fuelPrice: null,
            purchaseFuelQuantity: null,
            purchaseAmount: null,
            paymentAmount: null,
            fileUrlDetail: null,
            error: {
              purchaseFuelTypeId: '',
              purchaseFuelQuantity: '',
              purchaseAmount: '',
              paymentAmount: '',
            },
          },
        },
      },
    });
  },

  isIamValidToSave: (loginUserRoleId) => {
    const { creditCustomerState, updateCreditCustomerError } = get();

    const creditCustomerStateCopy = JSON.parse(
      JSON.stringify(creditCustomerState),
    );

    let isValid = true;
    const error = creditCustomerStateCopy?.error;

    // Checking company
    if (checkRolePermission('superAdmin', loginUserRoleId)) {
      if (!creditCustomerState?.companyId) {
        isValid = false;
        error.companyId = 'Select company';
      } else {
        error.companyId = '';
      }
    }

    // Checking location
    if (checkRolePermission('superAdmin_admin', loginUserRoleId)) {
      if (!creditCustomerState?.locationId) {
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
      if (!creditCustomerState?.branchId) {
        isValid = false;
        error.branchId = 'Select branch';
      } else {
        error.branchId = '';
      }
    }

    // Checking credit customername
    if (!creditCustomerState?.name) {
      isValid = false;
      error.name = 'Enter name';
    } else {
      error.name = '';
    }

    // Checking credit limit
    if (!creditCustomerState?.creditLimit) {
      isValid = false;
      error.creditLimit = 'Select credit limit';
    } else {
      error.creditLimit = '';
    }
    // Checking due date
    if (!creditCustomerState?.dueDate) {
      isValid = false;
      error.dueDate = 'Enter due date';
    } else {
      error.dueDate = '';
    }
    // Checking countryCode
    if (!creditCustomerState?.countryCode) {
      isValid = false;
      error.countryCode = 'Select country code';
    } else {
      error.countryCode = '';
    }
    // Checking mobileNumber
    if (!creditCustomerState?.mobileNumber) {
      isValid = false;
      error.mobileNumber = 'Enter mobile number';
    } else if (creditCustomerState?.mobileNumber.length < 10) {
      isValid = false;
      error.mobileNumber = 'Enter a valid 10 digit mobile number';
    } else {
      error.mobileNumber = '';
    }

    // Checking emailId
    if (!creditCustomerState?.emailId) {
      isValid = false;
      error.emailId = 'Enter email id';
    } else {
      error.emailId = '';
    }
    // Checking roleId
    if (creditCustomerState?.roleId?.length === 0) {
      isValid = false;
      error.roleId = 'Select role';
    } else {
      error.roleId = '';
    }

    // UPDATE BRANCH MANAGER ERROR
    updateCreditCustomerError(error);
    return isValid;
  },

  updateCreditCustomerError: (value) => {
    const { creditCustomerState } = get();
    set({
      creditCustomerState: {
        ...creditCustomerState,
        error: value,
      },
    });
  },

  upsertCreditCustomer: async (payloadData) => {
    try {
      set({ submitLoading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/creditCustomer/upsertCreditCustomer`,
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
      set({ submitLoading: false });
      return response?.data?.status?.code;
    } catch (err) {
      set({ submitLoading: false });
      log('error', err);
      return toast.error(
        err?.response?.data?.status?.message ??
          err?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  creditCustomerStatusChange: async (creditCustomerId, statusId) => {
    try {
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/creditCustomer/updateCreditCustomerStatus`,
        {
          creditCustomerId: creditCustomerId,
          statusId: statusId,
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

  getCreditCustomerDataById: async (creditCustomerId) => {
    try {
      const { creditCustomerState } = get();
      const { getLocationMasterData, getBranchMasterData } =
        useMaster.getState();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/creditCustomer/getCreditCustomerById',
        'post',
        {
          creditCustomerId: creditCustomerId,
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          creditCustomerState: {
            ...creditCustomerState,
            // UPSERT CREDIT CUSTOMER
            creditCustomerId: data?.creditCustomerData?.id ?? '',
            name: data?.creditCustomerData?.name ?? '',
            countryCode: data?.creditCustomerData?.countryCode ?? '',
            mobileNumber: data?.creditCustomerData?.mobileNumber ?? '',
            emailId: data?.creditCustomerData?.emailId ?? '',
            address: data?.creditCustomerData?.address ?? '',
            creditLimit: data?.creditCustomerData?.creditLimit ?? null,
            dueDate: data?.creditCustomerData?.dueDate
              ? new Date(data?.creditCustomerData?.dueDate)
              : '',
            dueDatee: data?.creditCustomerData?.dueDate,
            companyId: data?.creditCustomerData?.companyId ?? '',
            companyName: data?.creditCustomerData?.companyName ?? '',
            locationId: data?.creditCustomerData?.locationId ?? '',
            locationName: data?.creditCustomerData?.locationName ?? '',
            branchId: data?.creditCustomerData?.branchId ?? '',
            branchName: data?.creditCustomerData?.branchName ?? '',
            createdAt: data?.creditCustomerData?.createdAt ?? '',
            updatedAt: data?.creditCustomerData?.updatedAt ?? '',
            profilePicture: data?.creditCustomerData?.profilePicture ?? '',
            statusId: data?.creditCustomerData?.accountStatusId ?? '',
            statusName: data?.creditCustomerData?.accountStatusName ?? '',
            purchasedAmount: data?.creditCustomerData?.purchasedAmount ?? '',
            error: {
              name: '',
              countryCode: '',
              mobileNumber: '',
              emailId: '',
              creditLimit: '',
              dueDate: '',
              companyId: '',
              locationId: '',
              branchId: '',
            },
          },
        });
        if (data?.creditCustomerData?.companyId) {
          await getLocationMasterData(data?.creditCustomerData?.companyId);
        }
        if (
          data?.creditCustomerData?.companyId &&
          data?.creditCustomerData?.locationId
        ) {
          await getBranchMasterData(
            data?.creditCustomerData?.companyId,
            data?.creditCustomerData?.locationId,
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

  getCreditTransactionData: async (
    offset,
    limit,
    creditCustomerId,
    transactionTypeInList,
    fromDate,
    toDate,
    isScroll,
  ) => {
    try {
      const { creditCustomerState } = get();
      const { creditTransaction } = creditCustomerState;
      const { creditTransactionData } = creditTransaction;

      if (!isScroll) {
        set({ transactionListLoading: true });
      }
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/creditTransaction/getAllCreditTransaction',
        'post',
        {
          offset: offset ?? 0,
          limit: limit ?? 10,
          creditCustomerId: creditCustomerId ?? '',
          transactionTypeInList: transactionTypeInList ?? '',
          fromDate: fromDate ?? '',
          toDate: toDate ?? '',
        },
      ]);
      if (status?.code === 200) {
        set({
          transactionListLoading: false,
          creditCustomerState: {
            ...creditCustomerState,
            creditTransaction: {
              ...creditTransaction,
              offset: offset ?? 0,
              limit: limit ?? 10,
              fromDate: fromDate ?? '',
              toDate: toDate ?? '',
              transactionTypeInList: transactionTypeInList ?? 0,
              creditTransactionData: isScroll
                ? [...creditTransactionData, ...data?.creditTransactionData]
                : (data?.creditTransactionData ?? []),
              totalCreditTransactionDataCount: data?.count ?? 0,
            },
          },
        });
      } else {
        set({ transactionListLoading: false });
      }
      return status?.code;
    } catch (error) {
      set({ transactionListLoading: false });
      log('error', error);
      return toast.error(
        error?.response?.data?.status?.message ??
          error?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  upsertCreditTransaction: async (credit_customer_id) => {
    try {
      const { creditCustomerState } = get();
      const { creditTransaction } = creditCustomerState;
      const {
        transactionDetails,
        transactionType,
        transactionDate,
        nextDueDate,
        totalAmount,
      } = creditTransaction;

      set({ submitLoading: true });
      const data =
        transactionType === 1
          ? {
              creditCustomerId: credit_customer_id,
              transactionDate: transactionDate
                ? moment(transactionDate).format('yyyy-MM-DD')
                : '',
              totalAmount: parseFloat(totalAmount) ?? 0,
              creditTransactionDetails: transactionDetails,
            }
          : {
              creditCustomerId: credit_customer_id,
              transactionDate: transactionDate
                ? moment(transactionDate).format('yyyy-MM-DD')
                : '',
              nextDueDate: nextDueDate,
              totalAmount: parseFloat(totalAmount) ?? 0,
              creditTransactionDetails: transactionDetails,
            };

      const response = await httpRequest(
        'post',
        transactionType === 1
          ? `${envConfig.api_url}/creditTransaction/upsertPurchaseCreditTransaction`
          : `${envConfig.api_url}/creditTransaction/upsertPaymentCreditTransaction`,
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
      set({ submitLoading: false });
      return response?.data?.status?.code;
    } catch (err) {
      set({ submitLoading: false });
      log('error', err);
      return toast.error(
        err?.response?.data?.status?.message ??
          err?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  getTransactionDataById: async (credit_transaction_id) => {
    try {
      const { creditCustomerState } = get();
      const { creditTransaction } = creditCustomerState;
      const { getLocationMasterData, getBranchMasterData } =
        useMaster.getState();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/creditTransaction/getCreditTransactionById',
        'post',
        {
          creditTransactionId: credit_transaction_id,
        },
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          creditCustomerState: {
            ...creditCustomerState,
            // UPSERT CREDIT TRANSACTION LIST
            creditTransaction: {
              ...creditTransaction,
              transactionId: data?.creditTransactionData?.transactionId ?? '',
              transactionType:
                data?.creditTransactionData?.transactionTypeId ?? 1,
              transactionDate: data?.creditTransactionData?.transactionDate
                ? new Date(data?.creditTransactionData?.transactionDate)
                : '',
              nextDueDate: data?.creditTransactionData?.nextDueDate
                ? new Date(data?.creditTransactionData?.nextDueDate)
                : '',
              error: {
                transactionType: '',
                transactionDate: '',
                nextDueDate: '',
              },
              totalAmount: data?.creditTransactionData?.totalAmount ?? 0,
              transactionDetails:
                Array.isArray(data?.creditTransactionDetails) &&
                data?.creditTransactionDetails?.length > 0
                  ? constructData(data?.creditTransactionDetails)
                  : [],
              transactionDeleteIndex: -1,
              transactionDetailDrawerData: {
                id: '',
                vehicleNumber: '',
                purchaseFuelTypeId: null,
                pumpNumber: '',
                pumpName: '',
                fuelPrice: null,
                purchaseFuelQuantity: null,
                purchaseAmount: null,
                paymentAmount: null,
                fileUrlDetail: null,
                error: {
                  purchaseFuelTypeId: '',
                  purchaseFuelQuantity: '',
                  purchaseAmount: '',
                  paymentAmount: '',
                },
              },
            },
          },
        });
        // if (data?.creditCustomerData?.companyId) {
        //   await getLocationMasterData(data?.creditCustomerData?.companyId);
        // }
        // if (
        //   data?.creditCustomerData?.companyId &&
        //   data?.creditCustomerData?.locationId
        // ) {
        //   await getBranchMasterData(
        //     data?.creditCustomerData?.companyId,
        //     data?.creditCustomerData?.locationId,
        //   );
        // }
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
