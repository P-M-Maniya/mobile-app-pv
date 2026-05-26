import React, { JSX } from 'react';
import { ToastProps } from 'react-native-toast-message';

import { ThemedBaseToast, ThemedErrorToast } from '$components/toast/ThemedToast';

export const toastConfig: Record<string, (props: ToastProps) => JSX.Element> = {
  success: props => <ThemedBaseToast {...props} />,
  error: props => <ThemedErrorToast {...props} />,
};
