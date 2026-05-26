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
    },
    title: {
      textAlign: 'center',
      fontSize: getFontSize('xl'),
    },
    backButton: {
      alignSelf: 'center',
    },
    backButtonText: {
      fontSize: getFontSize('xs'),
      color: currentTheme.colors.primary,
      textDecorationLine: 'underline',
    },
  });
};

export default createStyles;
