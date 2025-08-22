import { useSelector } from 'react-redux';

import { loggedUser } from 'store/features/authSlice';

const useMasterPermission = () => {
  const checkLoggedInUser = useSelector(loggedUser);
  const masterArr = [
    'Cms',
    'Translations',
    'Email-Category',
    'Email-Template',
    'Frequency-Type',
    'Our-Team',
    'Specialties',
    'States',
    'Domain-Provider',
    'Pharmacy-Provider',
    'Shipping-Provider',
    'Dr-Visit-Fee',
    'Smtp-Provider',
    'Payment-Provider',
  ];
  if (
    checkLoggedInUser.user.user_type === 7 &&
    checkLoggedInUser.permission.length > 0 &&
    checkLoggedInUser.permission.some(perm => masterArr.includes(perm))
  ) {
    return true;
  } else {
    if (checkLoggedInUser.user.user_type === 1) {
      return true;
    } else {
      return false;
    }
  }
};

const useFinancePermission = () => {
  const checkLoggedInUser = useSelector(loggedUser);
  const financeArr = [
    'Transactions',
    'Orders',
    'Refund',
    'Organization-Orders',
    'Organization-Refund',
  ];
  if (
    checkLoggedInUser.user.user_type === 7 &&
    checkLoggedInUser.permission.length > 0 &&
    checkLoggedInUser.permission.some(perm => financeArr.includes(perm))
  ) {
    return true;
  } else {
    if (checkLoggedInUser.user.user_type === 1) {
      return true;
    } else {
      return false;
    }
  }
};

const useSettingPermission = () => {
  const checkLoggedInUser = useSelector(loggedUser);
  const settingArr = [
    'General',
    'Home-Page',
    'Organization-How-It-Works',
    'Stock-Clinic-Settings',
  ];
  if (
    checkLoggedInUser.user.user_type === 7 &&
    checkLoggedInUser.permission.length > 0 &&
    checkLoggedInUser.permission.some(perm => settingArr.includes(perm))
  ) {
    return true;
  } else {
    if (checkLoggedInUser.user.user_type === 1) {
      return true;
    } else {
      return false;
    }
  }
};

export { useMasterPermission, useFinancePermission, useSettingPermission };
