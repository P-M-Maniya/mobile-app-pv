import React from 'react';
import { ActivityIndicator } from 'react-native';

import createStyles from '$components/loader/styles.ts';

import { useTheme } from '../../shared/provider';

const Loader = () => {
  const { currentTheme } = useTheme();
  const styles = createStyles({ currentTheme });

  return (
    <ActivityIndicator size="small" color={currentTheme.colors.primary} style={styles.loader} />
  );
};

export default Loader;
