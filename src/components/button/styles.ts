import { StyleSheet } from 'react-native';

import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  return StyleSheet.create({
    button: {
      marginVertical: 10,
      borderRadius: 100,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: currentTheme.colors.primary,
    },

    disabled: {
      backgroundColor: currentTheme.colors.secondary,
    },

    contentContainer: {
      gap: 8,
    },
  });
};

export default createStyles;
