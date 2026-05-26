import { StyleSheet } from 'react-native';

import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  return StyleSheet.create({
    modal: {
      justifyContent: 'flex-end',
      margin: 0,
    },
    container: {
      backgroundColor: currentTheme.colors.background,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingHorizontal: 16,
      paddingBottom: 16,
      width: '100%',
    },
    dragIndicatorContainer: {
      alignItems: 'center',
      paddingVertical: 10,
    },
    dragIndicator: {
      width: 40,
      height: 5,
      backgroundColor: '#C4C4C4',
      borderRadius: 2.5,
    },
  });
};

export default createStyles;
