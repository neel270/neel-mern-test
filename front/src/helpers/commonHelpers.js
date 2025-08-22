import { useQuery } from '@tanstack/react-query';
import { decode as base64_decode, encode as base64_encode } from 'base-64';
import CryptoJS from 'crypto-js';
import moment from 'moment-timezone';
import { useEffect, useRef } from 'react';
/**
    This function will call in the page, where it is used, and will return image source, and set preview url
*/
const imagePreviewFromik = file => {
  if (!file) {
    return '';
  }
  const url =
    'data:image/png;base64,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';
  if (typeof file === 'string') {
    let extansion = file.split('.');
    let type = '';
    if (file.startsWith('data:')) {
      type = file.split(';')[0]?.split('/')[1];
    } else {
      const pathArray = file.split('/');
      const pathArrayHeader = pathArray[pathArray.length - 1].split('?');
      extansion = pathArrayHeader[pathArrayHeader.length - 2].split('.');

      type = extansion[extansion.length - 1];
    }
    if (type !== 'pdf') {
      return file;
    } else {
      return url;
    }
  }
  const extansion = file.name.split('.');
  const imgUrl = URL.createObjectURL(file);
  if (extansion[extansion.length - 1] !== 'pdf') {
    return imgUrl;
  } else {
    return url;
  }
};

const isValidURL = string => {
  try {
    return Boolean(new URL(string));
  } catch (e) {
    return false;
  }
};

const urlToGetExtension = url => {
  if (!url) {
    return '';
  }
  if (typeof url === 'string') {
    if (url.startsWith('data:')) {
      return url.split(';')[0]?.split('/')[1];
    }
    const pathArray = url.split('/');
    const pathArrayHeader = pathArray[pathArray.length - 1].split('?');
    const extansion = pathArrayHeader[pathArrayHeader.length - 2].split('.');
    return extansion[extansion.length - 1];
  } else {
    const extansion = url.name.split('.');
    const imgUrl = URL.createObjectURL(url);
    if (extansion[extansion.length - 1] !== 'pdf') {
      return imgUrl;
    }
  }
  return url;
};
/**
    This function will call on select when user select options in corresponding file
*/

const defaultValue = (option, value) => {
  if (typeof value === 'string' || typeof value === 'number') {
    return option ? option.find(option => option.value === value) : '';
  } else {
    return option
      ? option.filter(option => {
          return value.includes(option.value.toString());
        })
      : '';
  }
};

/**
    This function will return random number 
*/
const randomNumber = (min = 1, max = 1000) => {
  return Math.floor(Math.random() * (max - min + 1) + min);
};
/**
    This function will return numbers only not and will escape characters from string
*/
const allowNumbersOnly = e => {
  let val = e.target.value;
  let input_val = e.currentTarget.value;
  if (isNaN(input_val)) {
    input_val = '';
    return input_val;
  } else {
    input_val = e.currentTarget.value;
    val = input_val;
    return val;
  }
};
/**
    This function will return numbers with decimal values, 
    and will be used for input onChange events
*/
const addDecimalVal = e => {
  let input_val = e.currentTarget.value;
  const decimal_pos = input_val.indexOf('.');
  const left_side = input_val.substring(0, decimal_pos);
  const right_side = input_val.substring(decimal_pos);
  let final_val;
  if (input_val !== '') {
    if (isNaN(input_val)) {
      input_val = '';
      return input_val;
    } else {
      final_val = left_side + right_side;
      return final_val;
    }
  }
};
/**
    This function will return numbers with decimal values,
    and will be used for input onBlur events
*/
const addDecimalONBlur = input_val => {
  const decimal_pos = input_val.indexOf('.');
  const right_side = input_val.substring(decimal_pos);
  if (decimal_pos < 0 && input_val !== '') {
    return `${input_val}.00`;
  } else if (right_side.length === 1) {
    return `${input_val}00`;
  } else {
    return input_val;
  }
};
/**
    This function will return numbers with decimal values by 2,
*/
const currencyFormatFloat = e => {
  e.preventDefault();
  let input_val = e.currentTarget.value,
    blur = false,
    fixed = true;
  // don't validate empty input
  if (!input_val) {
    return '';
  }

  if (blur) {
    if (input_val === '' || input_val === 0) {
      return 0;
    }
  }

  if (input_val.length === 1 && isNaN(input_val) === false) {
    return parseInt(input_val);
  }

  input_val = `${input_val}`;

  let negative = '';
  if (input_val.substr(0, 1) === '-') {
    negative = '-';
  }
  // check for decimal
  if (input_val.indexOf('.') >= 0) {
    // get position of first decimal
    // this prevents multiple decimals from
    // being entered
    const decimal_pos = input_val.indexOf('.');

    // split number by decimal point
    let left_side = input_val.substring(0, decimal_pos);
    let right_side = input_val.substring(decimal_pos);

    // add commas to left side of number
    left_side = left_side.replace(/\D/g, '');

    if (fixed && right_side.length > 3) {
      right_side = parseFloat(0 + right_side).toFixed(2);
      right_side = right_side.substr(1, right_side.length);
    }

    // validate right side
    right_side = right_side.replace(/\D/g, '');

    // Limit decimal to only 2 digits
    if (right_side.length > 2) {
      right_side = right_side.substring(0, 2);
    }

    if (blur && parseInt(right_side) === 0) {
      right_side = '';
    }

    // join number by .
    // input_val = left_side + "." + right_side;

    if (blur && right_side.length < 1) {
      input_val = left_side;
    } else {
      input_val = `${left_side}.${right_side}`;
    }
  } else {
    // no decimal entered
    // add commas to number
    // remove all non-digits
    input_val = input_val.replace(/\D/g, '');
  }

  if (
    input_val.length > 1 &&
    input_val.substr(0, 1) === '0' &&
    input_val.substr(0, 2) !== '0.'
  ) {
    input_val = input_val.substr(1, input_val.length);
  } else if (input_val.substr(0, 2) === '0,') {
    input_val = input_val.substr(2, input_val.length);
  }
  return negative + input_val;
};
/**
    This function will return true if all keys values in objects are empty,
    and false if any value exists
*/
const checkAllValueEmptyInObj = data => {
  if (data) {
    Object.values(data).every(value => {
      if (value === null || value === undefined || value === '') {
        return true;
      }
      return false;
    });
  }
};
/**
    This function will format a date by date month and year of 4 digits
*/
const dateFormatCommon = () => {
  return 'MM-dd-yyyy';
};
const fileToDataUri = file =>
  new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = event => {
      resolve(event.target.result);
    };
    reader.readAsDataURL(file);
  });
const s3BucketFileUpload = async (file, type, uploadURL) => {
  const binary = atob(file.split(',')[1]);
  const array = [];
  for (let i = 0; i < binary.length; i++) {
    array.push(binary.charCodeAt(i));
  }
  const blobData = new Blob([new Uint8Array(array)], {
    type: type,
  });
  const result = await fetch(uploadURL, {
    method: 'PUT',
    body: blobData,
  });
  return result;
};
const handelEnterKeyStopPress = e => {
  if (e.keyCode === 13 || e.which === 13) {
    e.preventDefault();
    return false;
  }
};
const defaultDateTimeFormate = 'MM-DD-YYYY hh:mm A';
const defaultTimeFormate = 'hh:mm A';
const defaultDateFormate = 'MM-DD-YYYY';
const setFormatDate = date => {
  return date && date !== ''
    ? moment(
        date.replace(/T/g, ' ').replace(/Z|z/g, '').split('.')[0] || ''
      ).format(defaultDateFormate)
    : null;
};
const setFormatUtcDate = date => {
  return date && date !== ''
    ? moment
        .utc(date.replace(/T/g, ' ').replace(/Z|z/g, '').split('.')[0] || '')
        .format(defaultDateFormate)
    : null;
};
const setFromatUtcTime = time => {
  return time && time !== ''
    ? moment
        .utc(time.replace(/T/g, ' ').replace(/Z|z/g, '').split('.')[0] || '')
        .format(defaultTimeFormate)
    : null;
};
const setFromatTime = time => {
  return time && time !== ''
    ? moment(
        time.replace(/T/g, ' ').replace(/Z|z/g, '').split('.')[0] || ''
      ).format(defaultTimeFormate)
    : null;
};
const setFormatUtcDateAndTime = dateTime => {
  return dateTime && dateTime !== ''
    ? moment
        .utc(
          dateTime.replace(/T/g, ' ').replace(/Z|z/g, '').split('.')[0] || ''
        )
        .format(defaultDateTimeFormate)
    : null;
};
const setFormatDateAndTime = dateTime => {
  return dateTime && dateTime !== ''
    ? moment(
        dateTime.replace(/T/g, ' ').replace(/Z|z/g, '').split('.')[0] || ''
      ).format(defaultDateTimeFormate)
    : null;
};

const momentTimezoneChange = (
  fromTimezone,
  toTimezone,
  fromTimeFormat,
  toTimeFormat,
  datetime
) => {
  // Define your datetime string and its original timezone
  const originalDatetime = datetime;
  const originalTimezone = fromTimezone;
  const originalFormat = fromTimeFormat;
  // Convert the datetime to another timezone
  const convertedDatetime = moment
    .tz(originalDatetime, originalFormat, originalTimezone)
    .tz(toTimezone);
  return convertedDatetime.format(toTimeFormat);
};

const momentUTCTimezone = (
  fromTimezone,
  toTimezone,
  fromTimeFormat,
  toTimeFormat,
  dateTime
) => {
  const originalDatetime = dateTime;
  // const originalTimezone = fromTimezone;
  const originalFormat = fromTimeFormat;
  const convertedDatetime = moment
    .utc(originalDatetime, originalFormat)
    .tz(toTimezone) // Example target timezone
    .format(toTimeFormat); // Example format
  return convertedDatetime;
};
const key = CryptoJS.enc.Utf8.parse('12345678901234561234567890123456'); // 32 bytes key
const iv = CryptoJS.enc.Utf8.parse('1234567890123456'); // 16 bytes IV
const encryptValues = text => {
  try {
    const encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(text), key, {
      keySize: 256 / 8,
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });
    return base64_encode(encrypted.toString());
  } catch (error) {
    return text;
  }
};
const decryptValues = text => {
  try {
    const decrypted = CryptoJS.AES.decrypt(base64_decode(text), key, {
      keySize: 256 / 8,
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });

    return CryptoJS.enc.Utf8.stringify(decrypted);
  } catch (error) {
    return text;
  }
};

const defaultTimezone = () => {
  return 'America/Denver';
};

const UTCTimezone = () => {
  return 'Europe/London';
};
const currencyType = () => {
  return '$';
};
const customSelectStyles = {
  control: styles => ({
    ...styles,
    backgroundColor: 'white',
    borderRadius: '0.375rem',
    width: '100%',
    fontWeight: 400,
    fontSize: '15px',
    // minWidth: '150px',
    background: 'transparent',
    minHeight: 45,
    paddingLeft: '0.5rem',
    boxShadow: '0 !important',
    // backgroundColor: 'white',
    border: '1px solid #ced4da',
  }),
  option: styles => {
    return {
      ...styles,
      maxWidth: '100%',
      minWidth: '100px',
    };
  },
};
const randomKeyStringGenerate = (length = 32) => {
  const mask = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = length; i > 0; --i) {
    result += mask[Math.round(Math.random() * (mask.length - 1))];
  }
  return result;
};
function downloadFile(url, fileName) {
  // Set the File URL.

  // Create XMLHTTP Request.
  const req = new XMLHttpRequest();
  req.open('GET', url, true);
  req.responseType = 'blob';
  req.onload = function () {
    // Convert the Byte Data to BLOB object.
    const blob = new Blob([req.response], { type: 'application/octetstream' });

    // Check the Browser type and download the File.
    const isIE = !!document.documentMode;
    if (isIE) {
      window.navigator.msSaveBlob(blob, fileName);
    } else {
      const url = window.URL || window.webkitURL;
      const link = url.createObjectURL(blob);
      const a = document.createElement('a');
      a.setAttribute('download', fileName);
      a.setAttribute('href', link);
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };
  req.send();
}
const dateStringConvertDate = date => {
  if (!date) {
    return '';
  }
  const objectDate = new Date(date);
  let day = objectDate.getDate();

  let month = objectDate.getMonth() + 1;

  const year = objectDate.getFullYear();
  if (day < 10) {
    day = `0${day}`;
  }

  if (month < 10) {
    month = `0${month}`;
  }

  return `${year}-${month}-${day}`;
};
const formatPhoneNumber = phoneNumberString => {
  const cleaned = `${phoneNumberString}`.replace(/\D/g, '');
  const match = cleaned.match(/^(1|)?(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    const intlCode = match[1] ? '+1 ' : '';
    return [intlCode, '(', match[2], ') ', match[3], '-', match[4]].join('');
  }
  return null;
};

const fetchFile = file => {
  // for non-IE
  if (!window.ActiveXObject) {
    const save = document.createElement('a');
    save.href = file;
    save.target = '_blank';
    const timestamp = new Date().toISOString().replace(/[-:.]/g, '');
    const random = `${Math.random()}`.substring(2, 8);
    const filename = timestamp + random;
    save.download = filename;
    if (
      navigator.userAgent.toLowerCase().match(/(ipad|iphone|safari)/) &&
      navigator.userAgent.search('Chrome') < 0
    ) {
      document.location = save.href;
      // window event not working here
    } else {
      const evt = new MouseEvent('click', {
        view: window,
        bubbles: true,
        cancelable: false,
      });
      save.dispatchEvent(evt);
      (window.URL || window.webkitURL).revokeObjectURL(save.href);
    }
  }
};

const getCardTypeByName = name => {
  let type = 8;
  if (name.toLowerCase() === 'visa') {
    type = 2;
  } else if (name.toLowerCase() === 'mastercard') {
    type = 1;
  } else if (name.toLowerCase() === 'american_express') {
    type = 3;
  } else if (name.toLowerCase() === 'discover') {
    type = 4;
  } else if (name.toLowerCase() === 'diners_club') {
    type = 5;
  } else if (name.toLowerCase() === 'jcb') {
    type = 6;
  } else if (name.toLowerCase() === 'unionpay') {
    type = 7;
  }
  return type;
};

const adminPermission = (loginUser, permission) => {
  if (
    loginUser.user.user_type === 7 &&
    loginUser.permission.length > 0 &&
    loginUser.permission.includes(permission)
  ) {
    return true;
  } else {
    if (loginUser.user.user_type === 1) {
      return true;
    } else {
      return false;
    }
  }
};

const adminUrlPermission = (location, loginUser, navigate) => {
  const allowedRoute = ['dashboard', 'change-password', 'edit-profile'];
  const str = location.pathname.split('/');
  const capitalizedStr = str.map(data => {
    return data
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join('-');
  });
  // .split('-')
  // .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  // .join('-');
  const managePath = location.pathname
    .split('/')
    .some(path => allowedRoute.includes(path));
  if (
    loginUser.user.user_type === 7 &&
    loginUser.permission &&
    loginUser.permission.length > 0 &&
    !managePath &&
    !loginUser.permission.some(params => capitalizedStr.includes(params))
  ) {
    navigate('unauthorized');
  }
};
const useCustomQueryHook = (defaultParams = {}) => {
  const lastDataRef = useRef(null);
  const query = useQuery(defaultParams);
  useEffect(() => {
    if (
      !query.isLoading &&
      !query.isFetching &&
      query.data &&
      query.data !== lastDataRef.current
    ) {
      lastDataRef.current = query.data;
      defaultParams.onSuccess && defaultParams.onSuccess(query.data);
    }
  }, [query, defaultParams]);

  return query;
};
export {
  imagePreviewFromik,
  defaultValue,
  randomNumber,
  allowNumbersOnly,
  addDecimalVal,
  addDecimalONBlur,
  currencyFormatFloat,
  checkAllValueEmptyInObj,
  dateFormatCommon,
  urlToGetExtension,
  fileToDataUri,
  s3BucketFileUpload,
  handelEnterKeyStopPress,
  setFormatDate,
  setFromatTime,
  setFormatDateAndTime,
  setFormatUtcDate,
  setFromatUtcTime,
  setFormatUtcDateAndTime,
  momentTimezoneChange,
  defaultTimezone,
  defaultDateTimeFormate,
  defaultTimeFormate,
  defaultDateFormate,
  encryptValues,
  decryptValues,
  currencyType,
  customSelectStyles,
  randomKeyStringGenerate,
  downloadFile,
  UTCTimezone,
  momentUTCTimezone,
  dateStringConvertDate,
  formatPhoneNumber,
  isValidURL,
  fetchFile,
  getCardTypeByName,
  adminPermission,
  adminUrlPermission,
  useCustomQueryHook,
};
