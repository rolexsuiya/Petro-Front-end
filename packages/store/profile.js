/* eslint-disable no-unused-vars */
import { envConfig } from '@petroleum/config';
import { log } from '@petroleum/logger';
import { httpRequest, localStorageKeys, queryClient } from '@petroleum/utils';
import { toast } from 'react-hot-toast';
import { create } from 'zustand';

const initiallProfileStateData = {
  id: null,
  name: '',
  genderId: null,
  genderName: '',
  age: null,
  address: '',
  countryCode: '',
  mobileNumber: '',
  emailId: '',
  profilePicture: '',
  companyId: null,
  companyName: '',
  companyAddress: '',
  companyLogo: '',
  locationId: null,
  locationName: '',
  locationAddress: '',
  branchId: null,
  branchName: '',
  branchAddress: '',
  roleName: '',
  statusId: null,
  statusName: '',
  userRoleData: [],
  editProfileData: {
    name: '',
    genderId: null,
    genderName: '',
    age: null,
    address: '',
    emailId: '',
  },
  error: {
    name: '',
    gender: '',
    age: '',
    emailId: '',
  },
};
export const useProfile = create((set, get) => ({
  profileState: { ...initiallProfileStateData },
  loading: false,
  profileUpdateLoading: null,
  error: null,

  updateUserProfileEditData: (key, value) => {
    const { profileState } = get();
    const { editProfileData, error } = profileState;
    set({
      profileState: {
        ...profileState,
        editProfileData: {
          ...editProfileData,
          [key]: value,
        },
        error: {
          ...error,
          [key]: '',
        },
      },
    });
  },

  updateUserProfileData: (key, value) => {
    const { profileState } = get();
    set({
      profileState: {
        ...profileState,
        [key]: value,
      },
    });
  },

  updateUserProfileEditDataError: (value) => {
    const { profileState } = get();
    set({
      profileState: {
        ...profileState,
        error: value,
      },
    });
  },

  setUserProfileEditData: () => {
    const { profileState } = get();
    set({
      profileState: {
        ...profileState,
        editProfileData: {
          name: profileState?.name ?? '',
          genderId: profileState?.genderId ?? null,
          genderName: profileState?.genderName ?? '',
          age: profileState?.age ?? null,
          address: profileState?.address ?? '',
          emailId: profileState?.emailId ?? '',
        },
        error: {
          name: '',
          gender: '',
          age: '',
          emailId: '',
        },
      },
    });
  },

  clearEditProfileData: () => {
    const { profileState } = get();
    set({
      profileState: {
        ...profileState,
        editProfileData: {
          name: '',
          genderId: null,
          genderName: '',
          age: null,
          address: '',
          emailId: '',
        },
        error: {
          name: '',
          gender: '',
          age: '',
          emailId: '',
        },
      },
    });
  },

  isIamValidToSave: () => {
    const { profileState, updateUserProfileEditDataError } = get();

    const { editProfileData } = profileState;

    const profileDataCopy = JSON.parse(JSON.stringify(profileState));

    let isValid = true;
    const error = profileDataCopy?.error;

    // Checking name
    if (!editProfileData?.name) {
      isValid = false;
      error.name = 'Enter your name';
    } else {
      error.name = '';
    }

    // Checking gender
    if (!editProfileData?.genderId) {
      isValid = false;
      error.gender = 'Enter your gender';
    } else {
      error.gender = '';
    }

    // Checking age
    if (!editProfileData?.age > 0) {
      isValid = false;
      error.age = 'Enter your age';
    } else {
      error.age = '';
    }
    // Checking emailId
    const filter = /\S+@\S+\.\S+/;
    if (editProfileData?.emailId?.length === 0) {
      isValid = false;
      error.emailId = 'Enter the mail';
    } else if (
      editProfileData?.emailId?.length > 0 &&
      !filter.test(editProfileData?.emailId)
    ) {
      isValid = false;
      error.emailId = 'Enter the valid mail';
    } else {
      error.emailId = '';
    }
    // UPDATE PROFILE ERROR
    updateUserProfileEditDataError(error);
    return isValid;
  },

  getProfileData: async () => {
    try {
      const { profileState } = get();
      set({ loading: true });
      // For preventing duplicate request, we're using react-query
      const { status, data } = await queryClient.fetchQuery([
        '/userProfiles/getUserProfile',
        'get',
      ]);
      if (status?.code === 200) {
        set({
          loading: false,
          profileState: {
            ...profileState,
            id: data?.userData?.id ?? null,
            name: data?.userData?.name ?? '',
            genderId: data?.userData?.genderId ?? null,
            genderName: data?.userData?.genderName ?? '',
            age: data?.userData?.age ?? null,
            address: data?.userData?.address ?? '',
            countryCode: data?.userData?.countryCode ?? '',
            mobileNumber: data?.userData?.mobileNumber ?? '',
            emailId: data?.userData?.emailId ?? '',
            profilePicture: data?.userData?.profilePicture ?? '',
            companyId: data?.userData?.companyId ?? null,
            companyName: data?.userData?.companyName ?? '',
            companyAddress: data?.userData?.companyAddress ?? '',
            companyLogo: data?.userData?.companyLogo ?? '',
            locationId: data?.userData?.locationId ?? null,
            locationName: data?.userData?.locationName ?? '',
            locationAddress: data?.userData?.locationAddress ?? '',
            branchId: data?.userData?.branchId ?? null,
            branchName: data?.userData?.branchName ?? '',
            branchAddress: data?.userData?.branchAddress ?? '',
            roleName: data?.userData?.roleName ?? '',
            statusId: data?.userData?.statusId ?? null,
            statusName: data?.userData?.statusName ?? '',
            userRoleData: data?.userRoleData ?? [],
          },
        });
        return status?.code;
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

  upsertProfile: async () => {
    try {
      set({ loading: true });

      const { profileState, clearEditProfileData } = get();
      const { editProfileData } = profileState;

      const data = {
        name: editProfileData?.name ?? '',
        gender: editProfileData?.genderId ?? 0,
        age: editProfileData?.age ?? 0,
        address: editProfileData?.address ?? '',
        emailId: editProfileData?.emailId ?? '',
      };
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/userProfiles/updateUserProfile`,
        {
          ...data,
        },
        true,
      );

      if (response?.data?.status?.code === 200) {
        toast.success(response?.data?.status?.message);
        const token = response?.data?.data?.authToken;
        localStorage.setItem(localStorageKeys.authToken, token);

        await clearEditProfileData();

        set({ loading: false });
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

  profilePictureUpsert: async (event) => {
    try {
      set({ profileUpdateLoading: true });
      event.preventDefault();

      const formdata = new FormData();
      const files = event.target.files?.[0];

      formdata.append('file', files);
      const requestOptions = {
        method: 'POST',
        body: formdata,
        redirect: 'follow',
        headers: {
          Authorization: `Bearer ${
            localStorage.getItem(localStorageKeys?.authToken) ?? ''
          }`,
        },
      };
      const uploads = await fetch(
        `${envConfig.api_url}/userProfiles/upsertUserProfilePicture`,
        requestOptions,
      )
        .then((response) => response.json())
        .then((result) => result)
        .catch((error) => {
          set({ profileUpdateLoading: false });
          console.log('error', error);
        });
      set({ profileUpdateLoading: false });
      return uploads;
    } catch (err) {
      set({ profileUpdateLoading: false });
      log('error', err);
      return toast.error(
        err?.response?.data?.status?.message ??
          err?.message ??
          'Something went wrong please try again!',
      );
    }
  },

  // Delete PROFILE PICTURE
  deleteProfileImage: async (id) => {
    const { profileState } = get();
    try {
      set({ profileUpdateLoading: true });
      const response = await httpRequest(
        'post',
        `${envConfig.api_url}/userProfiles/deleteProfilePicture`,
        {},
        true,
      );
      if (response.data?.status?.code === 200) {
        set({
          profileState: {
            ...profileState,
            profilePicture: '',
          },
        });
      }
      set({ profileUpdateLoading: false });
      return response;
    } catch (error) {
      set({ profileUpdateLoading: false });
      // eslint-disable-next-line no-undef
      log('error', error);
      return toast.error(
        error?.response?.data?.status?.message ??
          error?.message ??
          'Something went wrong please try again!',
      );
    }
  },
}));
