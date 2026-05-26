import React from 'react';
import { BaseToast, ErrorToast } from 'react-native-toast-message';
import { BaseToastProps } from 'react-native-toast-message/lib/src/types';

import createStyles from '$components/toast/ThemedToast/styles.ts';

import { useTheme } from '../../../shared/provider';

const ThemedBaseToast = (props: BaseToastProps) => {
  const { currentTheme } = useTheme();
  const styles = createStyles({ currentTheme });

  return (
    <BaseToast
      {...props}
      text1NumberOfLines={5}
      text2NumberOfLines={5}
      contentContainerStyle={styles.contentContainerStyle}
      style={[styles.container, props.style]}
      text1Style={[
        styles.text1Style,
        {
          color: currentTheme.colors.success,
        },
      ]}
      text2Style={styles.text2Style}
    />
  );
};

const ThemedErrorToast = (props: BaseToastProps) => {
  const { currentTheme } = useTheme();
  const styles = createStyles({ currentTheme });

  return (
    <ErrorToast
      {...props}
      text1NumberOfLines={5}
      text2NumberOfLines={5}
      contentContainerStyle={styles.contentContainerStyle}
      style={[styles.container, props.style]}
      text1Style={[
        styles.text1Style,
        {
          color: currentTheme.colors.error,
        },
      ]}
      text2Style={styles.text2Style}
    />
  );
};

export { ThemedBaseToast, ThemedErrorToast };
