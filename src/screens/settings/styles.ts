import { StyleSheet } from 'react-native';

import { Theme } from '../../shared/theme';
interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  return StyleSheet.create({
    itemContainer: {
      padding: 12,
    },
    list: {
      paddingHorizontal: 16,
    },
    button: {
      marginHorizontal: 16,
    },
    textInputBtn: {
      marginTop: 30,
    },
  });
};
export default createStyles;
