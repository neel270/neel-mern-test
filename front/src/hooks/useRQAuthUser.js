import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';

import { AdminAuthService } from 'api';

/**
 * Hooks for Authentication Process
 */
const onDefaultError = error => {
  toast.error(error.message);
};
const useAdminLogin = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: AdminAuthService.login,
    onSuccess,
    onError,
  });
};
const useForgotPassword = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: AdminAuthService.forgotPassword,
    onSuccess,
    onError,
  });
};

const useOTPVerify = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: AdminAuthService.otpVerify,
    onSuccess,
    onError,
  });
};

const useResetPassword = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: AdminAuthService.resetPassword,
    onSuccess,
    onError,
  });
};

const useResendOtp = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: AdminAuthService.resendOtp,
    onSuccess,
    onError,
  });
};

const useGenrateRefreshToken = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationKey: 'genrate-refresh-token',
    mutationFn: AdminAuthService.genrateRefreshToken,
    onSuccess,
    onError,
  });
};

const useSetPassword = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: AdminAuthService.setPassword,
    onSuccess,
    onError,
  });
};

export {
  useAdminLogin,
  useResendOtp,
  useForgotPassword,
  useOTPVerify,
  useResetPassword,
  useGenrateRefreshToken,
  useSetPassword,
};
