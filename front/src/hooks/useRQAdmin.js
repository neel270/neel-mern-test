import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';

import { AdminUserService } from 'api';
import { useCustomQueryHook } from 'helpers';

/**
 * Hooks for Authentication Process
 */
const onDefaultError = error => {
  toast.error(error.message);
};

const useAdminList = (params, onSuccess, onError = onDefaultError) => {
  return useCustomQueryHook({
    queryKey: ['admin-users-list', [params]],
    queryFn: () => AdminUserService.listAdminUser(params),
    onSuccess,
    keepPreviousData: true,
    onError,
  });
};

const useAdminUserStatusChange = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: AdminUserService.updateStatusAdminUser,
    onSuccess,
    onError,
  });
};

const useUsersModule = (params, onSuccess, onError = onDefaultError) => {
  return useCustomQueryHook({
    queryKey: ['admin-users-module', [params]],
    queryFn: () => AdminUserService.listAdminUserModule(params),
    onSuccess,
    keepPreviousData: true,
    onError,
  });
};

const useAdminUserAdd = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: AdminUserService.addAdminUser,
    onSuccess,
    onError,
  });
};
const useAdminUserUpdate = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: AdminUserService.updateAdminUser,
    onSuccess,
    onError,
  });
};

const useAdminUserDelete = (onSuccess, onError = onDefaultError) => {
  return useMutation({
    mutationFn: AdminUserService.deleteAdminUser,
    onSuccess,
    onError,
  });
};

const useAdminUserView = (user_id, onSuccess, onError = onDefaultError) => {
  return useCustomQueryHook({
    queryKey: ['admin-user-view', { user_id }],
    queryFn: () => AdminUserService.viewAdminUser({ user_id }),
    onSuccess,
    onError,
  });
};

export {
  useAdminList,
  useAdminUserStatusChange,
  useUsersModule,
  useAdminUserAdd,
  useAdminUserUpdate,
  useAdminUserView,
  useAdminUserDelete,
};
