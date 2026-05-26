import { StyleSheet } from 'react-native';

import { getFontFamily } from '$components/text/utils';

import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  return StyleSheet.create({
    container: {
      marginVertical: 6,
    },
    dropdown: {
      height: 45,
      backgroundColor: currentTheme.colors.background,
      borderRadius: 8,
      paddingHorizontal: 14,
      paddingVertical: 12,
      borderWidth: 1,
      borderColor: currentTheme.colors.border,
    },
    focusedDropdown: {
      borderColor: currentTheme.colors.secondary,
      backgroundColor: currentTheme.colors.background,
    },
    item: {
      paddingVertical: 14,
      paddingHorizontal: 16,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: currentTheme.colors.background,
      borderBottomWidth: 1,
      borderBottomColor: currentTheme.colors.border,
    },
    selectedItem: {
      backgroundColor: currentTheme.colors.background,
    },
    itemText: {
      flex: 1,
      fontSize: 15,
      color: currentTheme.colors.black,
    },
    selectedItemText: {
      color: currentTheme.colors.primary,
    },
    checkmark: {
      width: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: currentTheme.colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkmarkText: {
      color: currentTheme.colors.textWhite,
      fontSize: 11,
    },
    placeholderStyle: {
      fontSize: 15,
      color: currentTheme.colors.text,
      fontFamily: getFontFamily('semibold'),
    },
    selectedTextStyle: {
      fontSize: 15,
      color: currentTheme.colors.text,
    },
    inputSearchStyle: {
      fontFamily: getFontFamily('semibold'),

      // height: 40,
      // fontSize: 15,
      // borderRadius: 6,
      // paddingHorizontal: 12,
      // backgroundColor: "#f5f5f5",
      // borderWidth: 1,
      // borderColor: "#e0e0e0",
      // color: "#000000",
      // marginBottom: 8,
    },
    selectedStyle: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 10,
      backgroundColor: currentTheme.colors.background,
      borderWidth: 1,
      borderColor: currentTheme.colors.border,
      marginTop: 6,
      marginRight: 6,
      paddingHorizontal: 10,
      paddingVertical: 6,
    },
    textSelectedStyle: {
      fontSize: 13,
      color: currentTheme.colors.text,
      marginRight: 4,
    },
    selectionCount: {
      marginTop: 6,
      fontSize: 12,
      color: currentTheme.colors.text,
      textAlign: 'right',
    },
  });
};

export default createStyles;
