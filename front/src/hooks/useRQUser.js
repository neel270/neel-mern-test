import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';

import { UserService } from 'api';
import { useCustomQueryHook } from 'helpers';

/**
 * Hook for user Informations after signup
 */
const onDefaultError = error => {
  toast.error(error.message);
};

const useGetProfile = (onSuccess, onError = onDefaultError) => {
  const query = useCustomQueryHook({
    queryKey: ['get-profile'],
    queryFn: UserService.getProfile,
    onSuccess,
    onError,
  });
  return query;
};
const useGetCountryCodeList = (onSuccess, onError = onDefaultError) => {
  const query = useCustomQueryHook({
    queryKey: ['country-code-list'],
    queryFn: UserService.getCountryCodeList,
    onSuccess,
    onError,
  });
  return query;
};

const useGetTimezoneList = (onSuccess, onError = onDefaultError) => {
  const query = useCustomQueryHook({
    queryKey: ['timezone-list'],
    queryFn: UserService.getTimezoneList,
    onSuccess,
    onError,
  });
  return query;
};

const useUpdateProfile = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: UserService.updateProfile,
    onSuccess,
    onError,
  });
};

const useChangePassword = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: UserService.updatePassword,
    onSuccess,
    onError,
  });
};

const useUpdateEmail = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: UserService.updateEmail,
    onSuccess,
    onError,
  });
};

const useUpdateEmailVerify = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: UserService.updateEmailVerify,
    onSuccess,
    onError,
  });
};

const useResendEamilOtp = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: UserService.resendOtp,
    onSuccess,
    onError,
  });
};

export {
  useGetProfile,
  useUpdateEmail,
  useUpdateProfile,
  useChangePassword,
  useGetCountryCodeList,
  useGetTimezoneList,
  useUpdateEmailVerify,
  useResendEamilOtp,
};
