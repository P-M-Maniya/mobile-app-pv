import { StyleSheet } from 'react-native';

import constant from '../../../shared/app-constant';
import { Theme } from '../../../shared/theme';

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
      height: (constant.screenWidth - 32) / 1.6,
      width: constant.screenWidth - 32,
    },
    dotView: {
      height: 8,
      width: 8,
      borderRadius: 15,
      backgroundColor: currentTheme.colors.primary,
    },
    rightActionContainer: {
      width: '20%',
    },
    rightActionButton: {
      alignItems: 'center',
      bottom: 0,
      justifyContent: 'center',
      position: 'absolute',
      top: 0,
      width: 75,
    },
    rightActionText: {
      fontSize: 30,
      padding: 8,
      borderRadius: 50,
    },
    cardContainer: {
      backgroundColor: currentTheme.colors.background,
      marginTop: 16,
      borderRadius: 10,
      marginHorizontal: 16,
      borderWidth: 1,
      borderColor: currentTheme.colors.border,
      overflow: 'hidden',
    },
    titleText: {
      padding: 8,
    },
    descriptionText: {
      paddingHorizontal: 8,
    },
    paginationContainer: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 4,
    },
    dotIndicator: {
      height: 6,
      width: 6,
      borderRadius: 6,
      marginHorizontal: 2,
    },
    dotActive: {
      backgroundColor: currentTheme.colors.secondary,
    },
    dotInactive: {
      backgroundColor: currentTheme.colors.border,
    },
  });
};

export default createStyles;
