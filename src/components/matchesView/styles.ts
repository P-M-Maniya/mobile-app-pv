import { StyleSheet } from 'react-native';

import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  return StyleSheet.create({
    actionContainer: {
      position: 'absolute',
      right: 16,
      top: 16,
      alignItems: 'center',
    },
    shareButton: {
      height: 36,
      width: 36,
      borderRadius: 36,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    gradient: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
    },
    contentContainer: {
      padding: 16,
    },
    buttonRow: {
      paddingHorizontal: 40,
    },
    button: {
      width: 50,
      height: 50,
      borderRadius: 50,
      backgroundColor: currentTheme.colors.background,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
    },
  });
};

export default createStyles;
