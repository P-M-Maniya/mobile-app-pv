import { StyleSheet } from 'react-native';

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
      top: 0,
      right: 0,
      width: 32,
      height: 32,
      borderRadius: 32,
      backgroundColor: currentTheme.colors.border,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
};

export default createStyles;
