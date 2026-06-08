import { envConfig } from '@petroleum/config';
import { log } from '@petroleum/logger';
import { httpRequest, localStorageKeys } from '@petroleum/utils';
import { toast } from 'react-hot-toast';
import create from 'zustand';

export const useOnboarding = create((set, get) => ({
  user: {
    countryCode: '',
    mobileNumber: '',
    password: '',
    error: {
      countryCode: '',
      mobileNumber: '',
      password: '',
    },
  },
  otpVerified: false,
  loading: null,
  sendingOTP: null,
  error: null,

  signIn: async () => {
    try {
      const { user } = get();
      const { countryCode, mobileNumber, password } = user;

      set({ loading: true });
      // Hitting the signin API
      const response = await httpRequest(
        'post',
        `${envConfig?.api_url}/auth/login`,
        {
          countryCode: countryCode ?? '',
          mobileNumber: mobileNumber ?? '',
          password: password ?? '',
        },
      );
      // If the user is exists
      if (
        response?.data?.status?.code === 200 &&
        response?.data?.data?.authToken
      ) {
        const token = response?.data?.data?.authToken;

        localStorage.setItem(localStorageKeys.authToken, token);
        toast.success(response?.data?.status?.message);
        set({
          loading: false,
          user: {
            ...user,
            error: {
              countryCode: '',
              mobileNumber: '',
              password: '',
            },
          },
        });
        return response?.data?.status?.code;
      } else {
        set({ loading: false });
        return toast.error(response?.data?.status?.message);
      }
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

  handleChange: (key, value) => {
    const { user } = get();
    if (key === 'mobileNumber') {
      set({
        user: {
          ...user,
          countryCode: value?.mobileCode ?? '',
          mobileNumber: value?.mobile ?? '',
        },
      });
    } else {
      set({
        user: {
          ...user,
          [key]: value,
        },
      });
    }
  },

  setData: (data) => {
    const { user } = get();

    set({
      user: {
        ...user,
        ...data,
      },
    });
  },

  toValidate: () => {
    const { user } = get();
    const { mobileNumber, error } = user;
    let isValid = true;
    const errorData = error;
    // Checking Mobile Number
    if (mobileNumber?.length === 0) {
      isValid = false;
      errorData.mobileNumber = 'Enter mobile number';
    } else if (mobileNumber?.length < 10) {
      isValid = false;
      errorData.mobileNumber = 'Enter a valid 10 digit mobile number';
    } else {
      errorData.mobileNumber = '';
    }
    set({
      user: {
        ...user,
        error: errorData,
      },
    });
    return isValid;
  },

  // Validation
  isIamValideToSignIn: () => {
    const { user } = get();
    const { countryCode, mobileNumber, password, error } = user;
    let isValid = true;
    const errorData = error;

    // Checking Mobile Number
    if (countryCode?.length === 0) {
      isValid = false;
      errorData.countryCode = 'Select country code';
    } else {
      errorData.countryCode = '';
    }

    // Checking Mobile Number
    if (mobileNumber?.length === 0) {
      isValid = false;
      errorData.mobileNumber = 'Enter a valid 10 digit mobile number';
    } else if (mobileNumber?.length < 10) {
      isValid = false;
      errorData.mobileNumber = 'Enter a valid 10 digit mobile number';
    } else {
      errorData.mobileNumber = '';
    }

    // Checking password
    if (password?.length === 0) {
      isValid = false;
      errorData.password = 'Enter password';
    } else {
      errorData.password = '';
    }
    set({
      user: {
        ...user,
        error: errorData,
      },
    });
    return isValid;
  },

  setPasswordValidate: () => {
    const { user } = get();
    const { confirmPassword, password, error } = user;
    let isValid = true;
    const errorData = error;
    // Checking password
    if (password.length === 0) {
      isValid = false;
      errorData.password = 'Enter new password';
    } else {
      errorData.password = '';
    }

    if (password.length < 8) {
      isValid = false;
      errorData.password = 'The password must be at least 8 characters';
    }
    // else if (
    //   !password.match(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{8,}$/)
    // ) {
    //   isValid = false;
    //   errorData.password =
    //     'Password must contain uppercase and lowercase letters, numbers, and special characters';
    // }
    else {
      errorData.password = '';
    }

    // Checking Confirm password
    if (confirmPassword.length === 0) {
      isValid = false;
      errorData.confirmPassword = 'Enter confirm password';
    } else {
      errorData.confirmPassword = '';
    }
    if (confirmPassword.length > 0 && password !== confirmPassword) {
      isValid = false;
      errorData.confirmPassword = 'Passwords do not match';
    }
    set({
      user: {
        ...user,
        error: errorData,
      },
    });
    return isValid;
  },

  forgotPassword: async () => {
    try {
      const { user } = get();
      set({ loading: true });
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/auth/forgotPassword`,
        {
          mobileNumber: user?.mobileNumber ?? '',
          countryCode: user?.countryCode ?? '',
        },
      );
      if (
        response?.data?.status?.code === 401 &&
        response?.data?.status?.message
      ) {
        set({ loading: false });
        return toast(response?.data?.status?.message, { icon: '⚠️' });
      }
      if (response?.data?.data?.authToken) {
        const token = response?.data?.data?.authToken;
        localStorage.setItem(localStorageKeys?.authTempKey, true);
        localStorage.setItem(localStorageKeys.authToken, token);
        set({
          loading: false,
          user: {
            ...user,
            error: {
              countryCode: '',
              mobileNumber: '',
              password: '',
            },
            type: 'forgotPassword',
          },
        });
        toast.success(response?.data?.status?.message);
        return response?.data?.status?.code;
      }
      return set({ loading: false });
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

  reSendOTP: async () => {
    try {
      set({ sendingOTP: true });
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/auth/resendOTP`,
        {},
        true,
      );
      set({ sendingOTP: false });

      return response?.data?.status;
    } catch (error) {
      set({ sendingOTP: false });
      // eslint-disable-next-line no-undef
      log('error', error);
      return toast.error('Error sending OTP, please try again!');
    }
  },

  verifyOtp: async (otp) => {
    try {
      set({ loading: true });
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/auth/verifyOTP`,
        {
          otp,
        },
        true,
      );
      if (response?.data?.status?.code === 400) {
        set({ loading: false });
        return toast.error('Please enter the correct OTP');
      }
      if (response?.data?.status?.code !== 200) {
        set({ loading: false });
        return toast.error(response?.data?.status?.message);
      }
      toast.success(response?.data?.status?.message);
      const { user } = get();
      set({
        loading: false,
        otpVerified: true,
        user: {
          ...user,
          password: '',
          confirmPassword: '',
          error: {
            password: '',
            confirmPassword: '',
          },
        },
      });
      const token = response?.data?.data?.authToken;

      if (user?.type !== 'forgotPassword') {
        localStorage.removeItem(localStorageKeys.authTempKey);
      }

      localStorage.setItem(localStorageKeys.authToken, token);
      return response?.data?.status?.code;
    } catch (err) {
      set({ loading: false, otpVerified: false });
      log('error', err);
      return toast.error(
        err?.response?.data?.status?.message ??
          err?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  resetPassword: async () => {
    try {
      const { user } = get();
      set({ loading: true });
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/auth/changePassword`,
        {
          password: user?.password ?? '',
        },
        true,
      );
      if (response?.data?.status?.code !== 200) {
        set({ loading: false });
        return toast.error(response?.data?.status?.message);
      }
      set({ loading: false });
      toast.success(
        `${response?.data?.status?.message}. Please sign in to continue`,
      );
      localStorage.clear();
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

  signUp: async () => {
    try {
      const { user } = get();
      const { password } = user;
      set({ loading: true });
      localStorage.removeItem(localStorageKeys.authTempKey);
      // Hitting the signup API
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/auth/signUp`,
        {
          password: password ?? '',
        },
        true,
      );

      // If the user is new

      if (response?.data?.data?.token && response?.data?.status?.code === 200) {
        const token = response?.data?.data?.token;
        localStorage.setItem(localStorageKeys?.authTempKey, true);
        localStorage.setItem(localStorageKeys.authToken, token);
        set({
          loading: false,
          user: {
            ...user,
            type: 'signIn',
          },
        });
        // For routing, the useRouting is used in the emptyLayout to handle the routing
        toast.success(response?.data?.status?.message);
        return response?.data?.status?.code;
      } else if (
        response?.data?.status?.code === 401 &&
        response?.data?.status?.message
      ) {
        // If the user is already exists
        set({
          loading: false,
        });
        toast(response?.data?.status?.message, { icon: '⚠️' });
        localStorage.clear();
        return response?.data?.status?.code;
      }
      return set({ loading: false });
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

  verifyOnboardUrl: async (userProfileId) => {
    try {
      set({ loading: true });

      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/auth/inviteLinkExpiredCheck`,
        {
          userProfileId: userProfileId,
        },
      );

      set({ loading: false });

      return response?.data;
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
}));
