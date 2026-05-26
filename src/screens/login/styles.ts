import { StyleSheet } from 'react-native';

import { getFontSize } from '$components/text/utils';

import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: currentTheme.colors.background,
    },
    vStack: {
      flex: 1,
      justifyContent: 'center',
      padding: 20,
      backgroundColor: currentTheme.colors.background,
    },
    title: {
      textAlign: 'center',
      fontSize: getFontSize('xl'),
    },

    forgotPasswordText: {
      textDecorationLine: 'underline',
    },
    signInButton: {
      alignSelf: 'center',
    },
    signInText: {
      color: currentTheme.colors.primary,
      fontSize: getFontSize('xs'),
      textDecorationLine: 'underline',
    },
  });
};

export default createStyles;
