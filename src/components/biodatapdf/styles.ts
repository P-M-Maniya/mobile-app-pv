import { StyleSheet } from 'react-native';

import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    generateButton: {
      backgroundColor: currentTheme.colors.primary,
      paddingHorizontal: 16,
      paddingVertical: 8,
      alignItems: 'center',
      borderRadius: 50,
      flexDirection: 'row',
    },
    generateButtonDisabled: {
      backgroundColor: currentTheme.colors.border,
    },
  });
};

export default createStyles;
