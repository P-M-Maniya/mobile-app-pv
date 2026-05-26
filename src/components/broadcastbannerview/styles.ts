import { StyleSheet } from 'react-native';

import constant from '../../shared/app-constant';
import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  return StyleSheet.create({
    mainProfileView: {
      backgroundColor: currentTheme.colors.background,
      paddingVertical: 16,
    },

    cardContainer: {
      borderRadius: 8,
      overflow: 'hidden',
      backgroundColor: currentTheme.colors.background,
    },

    profileImage: {
      height: (constant.screenWidth * 0.85) / 1.6,
      width: '100%',
    },

    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },

    textContainer: {
      paddingHorizontal: 16,
      paddingVertical: 8,
    },

    gradient: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
    },

    indicatorContainer: {
      position: 'absolute',
      top: 16,
      left: 0,
      right: 0,
      alignItems: 'center',
    },

    indicator: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: currentTheme.colors.background,
    },
  });
};

export default createStyles;
