import { StyleSheet } from 'react-native';

import { Theme } from '../../shared/theme';

interface StyleProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: StyleProps) =>
  StyleSheet.create({
    label: {
      alignSelf: 'flex-start',
    },
    required: {
      color: currentTheme.colors.error,
    },
    valueContainer: {
      height: 40,
      width: '100%',
      borderWidth: 1,
      borderRadius: 8,
      paddingHorizontal: 8,
      justifyContent: 'center',
      borderColor: currentTheme.colors.border,
    },
    valueText: {
      fontSize: 14,
      color: currentTheme.colors.text,
    },
    errorText: {
      alignSelf: 'flex-start',
      marginTop: 2,
    },
  });

export default createStyles;
