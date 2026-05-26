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
      marginVertical: 16,
      padding: 16,
      borderRadius: 8,
      alignItems: 'center',
    },
    profileImage: {
      height: constant.screenWidth / 4,
      width: constant.screenWidth / 4,
      borderRadius: constant.screenWidth,
    },
    dotView: {
      height: 8,
      width: 8,
      borderRadius: 15,
      backgroundColor: currentTheme.colors.primary,
    },
  });
};

export default createStyles;
