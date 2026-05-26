import { StyleSheet } from 'react-native';

import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  return StyleSheet.create({
    container: {
      borderRadius: 8,
    },
    rowContainer: {
      padding: 12,
    },
    defaultImage: {
      width: 100,
      height: 125,
      borderRadius: 8,
      margin: 6,
    },
  });
};

export default createStyles;
