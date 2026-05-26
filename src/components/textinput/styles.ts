import { StyleSheet } from 'react-native';

import { Theme } from '../../shared/theme';

interface StyleProps {
  currentTheme: Theme;
  multiline?: boolean;
  disabled?: boolean;
}

const createStyles = ({ currentTheme, multiline, disabled }: StyleProps) =>
  StyleSheet.create({
    label: {
      alignSelf: 'flex-start',
    },
    required: {
      color: currentTheme.colors.error,
    },
    inputContainer: {
      alignItems: multiline ? 'flex-start' : 'center',
      minHeight: multiline ? 80 : 40,
      borderWidth: 1,
      borderRadius: 8,
      borderColor: currentTheme.colors.border,
      height: multiline ? undefined : 40,
      width: '100%',
      paddingHorizontal: 8,
      // backgroundColor: disabled ? currentTheme.colors.background : currentTheme.colors.background,
    },
    textInput: {
      flex: 1,
      minHeight: multiline ? 80 : undefined,
      paddingVertical: multiline ? 8 : 0,
      textAlignVertical: multiline ? 'top' : 'center',
      color: disabled ? currentTheme.colors.text : currentTheme.colors.text,
    },
    errorText: {
      alignSelf: 'flex-start',
      marginTop: 2,
    },
  });

export default createStyles;
