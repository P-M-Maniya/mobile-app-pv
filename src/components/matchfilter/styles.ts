import { StyleSheet } from 'react-native';

import constant from '../../shared/app-constant';
import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  return StyleSheet.create({
    bottomSheetContainer: {
      height: constant.screenHeight - 150,
    },
    header: {
      paddingHorizontal: 16,
      paddingBottom: 8,
      borderBottomWidth: 1,
      borderBottomColor: currentTheme.colors.border,
    },
    content: {
      flex: 1,
      height: '100%',
    },
    sidebar: {
      width: 100,
      backgroundColor: currentTheme.colors.background,
      borderRightWidth: 2,
      borderRightColor: currentTheme.colors.border,
    },
    tabItem: {
      paddingVertical: 8,
      // margin: 5,
      alignItems: 'center',
      // borderRightWidth: 2,
      // borderRightColor: currentTheme.colors.border,
      borderRadius: 10,
      marginRight: 5,
    },
    tabItemActive: {
      backgroundColor: currentTheme.colors.border,
      borderRightColor: currentTheme.colors.primary,
    },
    contentArea: {
      flex: 1,
    },
    contentScrollContainer: {
      padding: 20,
    },
    optionItem: {
      padding: 2,
      paddingHorizontal: 8,
      backgroundColor: currentTheme.colors.background,
      borderWidth: 1,
      borderColor: currentTheme.colors.border,
      borderRadius: 8,
      marginBottom: 10,
    },
    optionItemActive: {
      backgroundColor: currentTheme.colors.background,
      borderColor: currentTheme.colors.primary,
    },
    ageSliderPlaceholder: {
      padding: 20,
      backgroundColor: currentTheme.colors.background,
      borderRadius: 8,
      alignItems: 'center',
    },
  });
};

export default createStyles;
