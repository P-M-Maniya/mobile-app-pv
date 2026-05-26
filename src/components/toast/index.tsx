import { t } from 'i18next';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import RNToast, { ToastShowParams } from 'react-native-toast-message';

import { toastConfig } from '$components/toast/config.tsx';

const Toast = () => {
  const { top } = useSafeAreaInsets();

  return <RNToast topOffset={top + 10} config={toastConfig} />;
};

Toast.show = RNToast.show;
Toast.hide = RNToast.hide;

export default Toast;

type ToastType = 'success' | 'error';

type ShowToastOptions = Partial<Omit<ToastShowParams, 'type' | 'text1' | 'text2'>>;

export const showToast = (
  type: ToastType,
  text1: string,
  text2?: string,
  options?: ShowToastOptions,
) => {
  switch (type) {
    case 'success':
      if (!text2) {
        text2 = text1;
        text1 = t('toastMsg.goodToGo');
      }
      break;

    case 'error':
      if (!text2) {
        text2 = text1;
        text1 = t('toastMsg.oops');
      }
      break;
  }

  Toast.show({
    type,
    text1,
    text2,
    autoHide: true,
    visibilityTime: 2500,
    position: 'top',
    ...options, // allow override
  });
};

export const hideToast = () => {
  Toast.hide();
};
