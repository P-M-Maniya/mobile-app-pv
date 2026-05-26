import { StyleSheet } from 'react-native';

import constant from '../../shared/app-constant';
import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  return StyleSheet.create({
    scrollContainer: { alignItems: 'center' },
    imageContainer: {
      width: 120,
      height: 120,
      borderRadius: 60,
    },
    editIconContainer: {
      position: 'absolute',
      top: 8,
      right: 8,
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: currentTheme.colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    otherMedia: {
      borderRadius: 8,
      height: constant.screenHeight / 1.8,
      width: constant.screenWidth - 32,
    },
  });
};

export default createStyles;
