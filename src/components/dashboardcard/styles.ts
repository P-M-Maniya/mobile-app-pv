import { StyleSheet } from 'react-native';

import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
  itemWidth: number;
}

const createStyles = ({ currentTheme, itemWidth }: IProps) => {
  return StyleSheet.create({
    actionContainer: {
      position: 'absolute',
      right: 16,
      top: 16,
      alignItems: 'center',
    },

    mainView: {
      marginRight: 16,
      borderRadius: 10,
      backgroundColor: currentTheme.colors.background,
    },
    profileImage: {
      width: itemWidth,
      height: itemWidth * 1.25,
      borderRadius: 10,
    },

    textVstack: { padding: 6 },

    interestedButton: { flexDirection: 'row', alignItems: 'center' },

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
      width: 20,
      height: 20,
      borderRadius: 20,
      backgroundColor: currentTheme.colors.background,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
};

export default createStyles;
