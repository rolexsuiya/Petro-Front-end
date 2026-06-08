/* eslint-disable default-param-last */
// eslint-disable-next-line import/extensions
import moment from 'moment';
import { getMomentWithOutDate } from '../dayjs';
import { localStorageKeys } from './constants';

export const routeTo = (store, path, state, routeAfter = 1000) => {
  if (state) {
    return setTimeout(() => {
      store.setState({ route: path, state });
    }, routeAfter);
  }
  return setTimeout(() => {
    store.setState({ route: path });
  }, routeAfter);
};

/* eslint-disable implicit-arrow-linebreak */
export const parseJwt = (token) => {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch (e) {
    return null;
  }
};

export const getAuthData = () => {
  // get the authToken from local storage
  const authToken = localStorage.getItem(localStorageKeys.authToken);
  return authToken ? parseJwt(authToken) : null;
};

/**
 * The below function convert the normal array of object to
 * {label: "",value:1} pair which is suitable for React Select
 * component.
 */
export const ConvertToReactSelect = (data, valueKey, labelKey) => {
  if (!data || !data?.length) {
    return [];
  }

  return data.map((val) => ({
    ...val,
    value: val[valueKey],
    label: val[labelKey],
  }));
};

/**
 * The below function convert the uploaded file to base64 file.
 */
export const ToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });

/**
 * The below function capitalize the given string.
 */
export const CapitalizeString = (string) => {
  if (!string) {
    return string;
  }
  return string.charAt(0).toUpperCase() + string.slice(1);
};

/**
 * The below function convert the HEX code to RGBA
 */
export function ConvertHexToRGBA(hex, opacity) {
  if (hex) {
    const { replace } = hex;
    const tempHex = replace('#', '');
    const r = parseInt(tempHex.substring(0, 2), 16);
    const g = parseInt(tempHex.substring(2, 4), 16);
    const b = parseInt(tempHex.substring(4, 6), 16);

    return `rgba(${r},${g},${b},${opacity / 100})`;
  }
  return null;
}

/**
 * The below function will scroll the page to the Top.
 */
export const ScrollToTop = () => {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
};

// Check the versions
export const semverGreaterThan = (versionA, versionB) => {
  const versionsA = versionA ? versionA.split(/\./g) : ['0', '0', '0'];
  const versionsB = versionB ? versionB.split(/\./g) : ['0', '0', '0'];

  while (versionsA.length || versionsB.length) {
    const a = Number(versionsA.shift());

    const b = Number(versionsB.shift());
    // eslint-disable-next-line no-continue
    if (a === b) continue;
    // eslint-disable-next-line no-restricted-globals
    return a > b || isNaN(b);
  }
  return false;
};

// Refresh the cache by clearing the cache and reload
export const refreshCacheAndReload = () => {
  if (caches) {
    // Service worker cache should be cleared with caches.delete()
    caches.keys().then((names) => {
      names.forEach((name) => {
        caches.delete(name);
      });
    });
  }
  // delete browser cache and hard reload
  window.location.reload(true);
};

// To get first letter of the name
export const getFirstLetterOfName = (name) =>
  name?.length > 0 ? name?.charAt(0) : '';

// To check number or not
export const isNumber = (value) => {
  if (value !== '0') {
    return true;
  }
  return false;
};

// To check decimal number or not
export const isDecimalNumber = (value) => {
  const decimalNumber = /^\d+(\.\d{1,2})?$/;
  if (value?.length > 0) {
    if (decimalNumber.test(value)) {
      return true;
    }
    return false;
  }
  return true;
};
// To check string or not
export const isString = (value) => {
  const letters = /^[A-Za-z_ ]+$/;
  if (value?.length > 0) {
    if (letters.test(value)) {
      return true;
    }
    return false;
  }
  return true;
};

export const handleUploadFile = async (e, isPdf) => {
  const formdata = new FormData();

  if (isPdf) {
    formdata.append(`files`, e);
  } else {
    for (let i = 0; i < e.length; i++) {
      formdata.append(`files`, e[i]);
    }
  }

  const requestOptions = {
    method: 'POST',
    body: formdata,
    redirect: 'follow',
  };
  const uploads = await fetch(
    'https://storage.healthcircles.care/docs/v1/file/multiple/upload',
    requestOptions,
  )
    .then((response) => response.json())
    .then((result) => result)
    .catch((error) => {
      console.log('error', error);
    });

  return uploads;
};

//
export const encodeImageFileAsURL = (element) => {
  const file = element;
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

export const removeExtension = (filename) => {
  if (filename) {
    return filename.substring(0, filename.lastIndexOf('.')) || filename;
  }
  return '';
};

// To check http url or not
export const isHttpURL = (value) => {
  const isUrl = /^https?:\/\//;
  if (value?.length > 0) {
    if (isUrl.test(value)) {
      return true;
    }
    return false;
  }
  return true;
};

// To change mobile number from 971630322 to xxxxx xxx22
export const encriptMobileNumber = (value) => {
  if (value) {
    return `${'*'.repeat(value.length - 5)} ${'*'.repeat(
      value.length - 7,
    )}${value.slice(-2)}`;
  }
};

export async function csvToJson(file) {
  const reader = new FileReader();
  const papa = await import('papaparse');
  return new Promise((resolve, reject) => {
    reader.onload = (event) => {
      const csvData = event.target.result;
      const json = papa.parse(csvData, { header: true }).data;
      resolve(json);
      return json;
    };

    reader.onerror = (event) => {
      reject(event);
    };

    reader.readAsText(file);
  });
}

export async function xlsxToJson(file) {
  const reader = new FileReader();
  const modules = await import('xlsx');
  const { read, utils } = modules;
  return new Promise((resolve, reject) => {
    reader.onload = (event) => {
      const data = event.target.result;
      const workbook = read(data, { type: 'binary' });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];
      const json = utils.sheet_to_json(worksheet, { raw: true });
      resolve(json);
      return json;
    };

    reader.onerror = (event) => {
      reject(event);
    };

    reader.readAsBinaryString(file);
  });
}

// To get file name
export const getFileName = (fileName) => {
  if (fileName) {
    return fileName?.split('.')?.[0] ?? '';
  }
  return '';
};

// To get file type
export const getFileType = (fileName) => {
  if (typeof fileName === 'string') {
    return fileName?.split('.').pop();
  }
  return '';
};

// To lazy load a script
export function lazyLoadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

export function ordinalSuffixOf(number) {
  const j = number % 10;
  const k = number % 100;
  if (j === 1 && k !== 11) {
    return `${number}st`;
  }
  if (j === 2 && k !== 12) {
    return `${number}nd`;
  }
  if (j === 3 && k !== 13) {
    return `${number}rd`;
  }
  return `${number}th`;
}

export function camelCaseToTitleCase(value) {
  const result = value?.length > 0 ? value?.replace(/([A-Z])/g, ' $1') : '';
  return result?.length > 0
    ? result?.charAt(0).toUpperCase() + result.slice(1)
    : '';
}

export function calculateFuelQuantity(amount, fuelPricePerLitter) {
  return (amount / fuelPricePerLitter)?.toFixed(2);
}
export function calculateTotalAmount(data, key) {
  let totalSum = 0;
  if (Array.isArray(data) && data?.length > 0) {
    data.forEach((item) => {
      totalSum = totalSum + item?.[key];
    });
  }
  return totalSum && totalSum > 0 ? totalSum?.toFixed(2) : 0;
}

export function getDateFormat(date, format) {
  return moment(date).format(format ?? 'YYYY-MM-DD');
}

export function getDateFormatForEnd(date, format) {
  return moment(date)
    .endOf('day')
    .format(format ?? 'YYYY-MM-DD');
}

export function getTimeFormat(date, format) {
  return moment(date).format(format ?? 'HH:mm:ss');
}

export function getStartDateOfMonth(format) {
  return moment()
    .startOf('month')
    .format(format ?? 'YYYY-MM-DD');
}

export function getCurrentDateOfMonth(format) {
  return moment().format(format ?? 'YYYY-MM-DD');
}

// find a difference between days (or) hours (or) mins for two days
export function timeDiffCalc(startDate, endDate) {
  let diffInMilliSeconds =
    Math.abs(new Date(startDate) - endDate ? new Date(endDate) : new Date()) /
    1000;
  // calculate days
  const days = Math.floor(diffInMilliSeconds / 86400);
  diffInMilliSeconds -= days * 86400;

  // calculate hours
  const hours = Math.floor(diffInMilliSeconds / 3600) % 24;
  diffInMilliSeconds -= hours * 3600;

  // calculate minutes
  const minutes = Math.floor(diffInMilliSeconds / 60) % 60;
  diffInMilliSeconds -= minutes * 60;

  if (days === 0 && hours === 0 && minutes > 0 && minutes < 60) {
    return minutes === 0 || minutes === 1
      ? `in ${minutes} min`
      : `in ${minutes} mins`;
  }
  if (days === 0 && hours > 0 && hours < 24) {
    return hours === 0 || hours === 1
      ? `in ${hours} hour`
      : `in ${hours} hours`;
  }
  if (days > 0) {
    return days === 0 || days === 1 ? `in ${days} day` : `in ${days} days`;
  }
}

export function timeDiffCalc1(startDate, endDate) {
  // Define your time strings
  const timeFormat = 'hh:mm A'; // Format for the time strings

  const time1 = moment(startDate, timeFormat);
  const time2 = moment(endDate, timeFormat);

  // Calculate the difference in minutes
  const differenceInMinutes = time2.diff(time1, 'minutes');

  // Convert the difference to hours and minutes
  const hours = Math.floor(differenceInMinutes / 60);
  const minutes = differenceInMinutes % 60;

  return hours > 0 && minutes > 0
    ? hours > 1
      ? `${hours} hrs ${minutes} mins`
      : `${hours} hr ${minutes} mins`
    : minutes > 0 && hours === 0
      ? `${minutes} mins`
      : hours > 0 && minutes === 0
        ? hours > 1
          ? `${hours} hrs`
          : `${hours} hr`
        : '0 hrs 0 min';
}

export function checkRolePermission(checkRole, authTokenRole) {
  // Check authorization to do this activity
  const roles = authTokenRole ?? [];

  const valuesToCheck =
    checkRole === 'superAdmin'
      ? [1]
      : checkRole === 'admin'
        ? [2]
        : checkRole === 'superAdmin_admin'
          ? [1, 2]
          : checkRole === 'locationManager'
            ? [3]
            : checkRole === 'superAdmin_admin_locationManager'
              ? [1, 2, 3]
              : checkRole === 'admin_locationManager'
                ? [2, 3]
                : checkRole === 'branchManager'
                  ? [4]
                  : checkRole ===
                      'superAdmin_admin_locationManager_branchManager'
                    ? [1, 2, 3, 4]
                    : checkRole === 'admin_locationManager_branchManager'
                      ? [2, 3, 4]
                      : checkRole === 'locationManager_branchManager'
                        ? [3, 4]
                        : checkRole === 'forecourtSupervisor'
                          ? [5]
                          : checkRole === 'fuelPumpAttendant'
                            ? [6]
                            : checkRole === 'airPumpAttendant'
                              ? [7]
                              : checkRole === 'housekeeping'
                                ? [8]
                                : checkRole === 'employee'
                                  ? [5, 6, 7, 8]
                                  : checkRole ===
                                      'admin_locationManager_branchManager_employee'
                                    ? [2, 3, 4, 5, 6, 7, 8]
                                    : checkRole ===
                                        'locationManager_branchManager_employee'
                                      ? [3, 4, 5, 6, 7, 8]
                                      : checkRole === 'branchManager_employee'
                                        ? [4, 5, 6, 7, 8]
                                        : checkRole === 'common'
                                          ? [1, 2, 3, 4, 5, 6, 7, 8]
                                          : [];

  const hasAnyRole = valuesToCheck.some((value) => roles.includes(value));

  return hasAnyRole;
}

export const showRolename = (arrData) => {
  const output = arrData
    .map((val) => val?.name)
    .join(', ')
    .replace(/, ([^,]*)$/, ' & $1');
  return output;
};

export const roleNameConstruct = (data) => {
  return data && data?.length ? data?.replace(/, ([^,]*)$/, ' & $1') : '';
};

export function diffYMDHMS(date) {
  if (!date) {
    return;
  }
  const date1 = getMomentWithOutDate();

  const years = date1.diff(date, 'year');
  date.add(years, 'years');

  const months = date1.diff(date, 'months');
  date.add(months, 'months');

  const weeks = date1.diff(date, 'weeks');
  date.add(weeks, 'weeks');

  const days = date1.diff(date, 'days');
  date.add(days, 'days');

  const hours = date1.diff(date, 'hours');
  date.add(hours, 'hours');

  const minutes = date1.diff(date, 'minutes');
  date.add(minutes, 'minutes');

  // eslint-disable-next-line no-unused-vars
  // const seconds = date1.diff(date, 'seconds');

  if (years) {
    return `${years}y`;
  }
  if (months) {
    return `${months}m`;
  }
  if (weeks) {
    return `${weeks}w`;
  }
  if (days) {
    return `${days}d`;
  }
  if (hours) {
    return `${hours}h`;
  }
  if (minutes) {
    return `${minutes}m`;
  }
}

export function roleConstruct(roleData) {
  return roleData.replace(/,([^,]+)$/, ' &$1');
}

export function convertSecsToHours(value) {
  const res =
    typeof value === 'string'
      ? (Math.round((parseInt(value) / 3600) * 10) / 10).toString()
      : '0'; // Convert seconds to hours and round
  return res === 0 ? '0 hr' : res <= 1 ? `${res} hr` : `${res} hrs`;
}

export function numberToRupeeFormat(value) {
  // return typeof value === 'number'
  //   ? value.toLocaleString('en-IN') + '/-'
  //   : `${value}/-`;

  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

  return `${formatted}/-`;
}

// Function to check if the vehicle number matches the pattern
export function validateVehicelNumber(vehicleNumber) {
  // Define the regex pattern
  const vehicleNumberPatternWithSpace = /^[A-Z]{2}\s\d{2}\s[A-Z]{2}\s\d{4}$/;
  const vehicleNumberPatternWithoutSpace = /^[A-Z]{2}\d{2}[A-Z]{2}\d{4}$/;

  return (
    vehicleNumberPatternWithSpace.test(vehicleNumber) ||
    vehicleNumberPatternWithoutSpace.test(vehicleNumber)
  );
}

export function covertToUtcDateFromDate(date) {
  // Define the date
  const date_ = moment(date ?? new Date());

  // Add 5 hours and 30 minutes
  const newDate = date_.add(5, 'hours').add(30, 'minutes');

  return newDate.format('YYYY-MM-DD HH:mm');
  // Input:  2024-12-15
  // Output: 2024-12-15 05:30
}

export function covertToUtcDateToDate(date) {
  // Define the date
  const date_ = moment(date ?? new Date());

  // Add 1 day and 5 hours 30 minutes
  const newDate = date_.add(1, 'days').add(5, 'hours').add(30, 'minutes');

  return newDate.format('YYYY-MM-DD HH:mm');
  // Input:  2024-12-15
  // Output: 2024-12-16 05:30
}

export function getDueStatusInDays(dueDateStr) {
  const dueDate = new Date(dueDateStr);
  const currentDate = new Date();

  // Reset time to avoid issues with time differences
  dueDate.setHours(0, 0, 0, 0);
  currentDate.setHours(0, 0, 0, 0);

  const diffTime = dueDate - currentDate;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function getDueStatusInWords(dueDateStr) {
  const dueDate = new Date(dueDateStr);
  const currentDate = new Date();

  // Reset time to avoid issues with time differences
  dueDate.setHours(0, 0, 0, 0);
  currentDate.setHours(0, 0, 0, 0);

  const diffTime = dueDate - currentDate;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays > 0) {
    return `Due in ${diffDays} days`;
  } else if (diffDays < 0) {
    return `Overdue for ${Math.abs(diffDays)} days`;
  } else {
    return 'Due today';
  }
}

export function fixTwoDigitAfterDecimal(number) {
  if (typeof number === 'number' && !isNaN(number)) {
    return parseFloat(number.toFixed(2)); // Ensures it's still a number
  }
  return 'NaN'; // Handle non-number cases
}
