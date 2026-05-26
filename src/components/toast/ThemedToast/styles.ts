import { StyleSheet } from 'react-native';

import { getFontFamily, getFontSize } from '$components/text/utils.ts';

import appStyle from '../../../shared/app-style';
import { Theme } from '../../../shared/theme';

interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  const appStyles = appStyle(currentTheme);

  return StyleSheet.create({
    container: {
      height: '100%',
      borderRadius: 8,
      paddingVertical: 8,
      paddingHorizontal: 16,
      backgroundColor: currentTheme.colors.background,
      borderLeftWidth: 0,
      ...appStyles.smallShadow,
    },
    contentContainerStyle: {
      paddingHorizontal: 0,
    },
    text1Style: {
      fontSize: getFontSize('sm'),
      fontFamily: getFontFamily('bold'),
      textTransform: 'capitalize',
    },
    text2Style: {
      fontFamily: getFontFamily('semibold'),
      fontSize: getFontSize('xs'),
      color: currentTheme.colors.text,
    },
  });
};

export default createStyles;
