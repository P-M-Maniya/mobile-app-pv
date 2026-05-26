import { StyleSheet } from 'react-native';

import constant from '../../shared/app-constant';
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

    mainProfileView: {
      backgroundColor: currentTheme.colors.background,
      margin: 16,
      padding: 16,
      borderRadius: 12,
    },

    profileImage: {
      height: constant.screenWidth / 4,
      width: constant.screenWidth / 4,
      borderRadius: constant.screenWidth,
    },

    secondProfileView: { flex: 1, marginLeft: 8, alignItems: 'center', marginTop: 10 },

    dotView: {
      height: 8,
      width: 8,
      borderRadius: 15,
      backgroundColor: currentTheme.colors.primary,
    },

    textVstack: { padding: 6 },

    interestedButton: { flexDirection: 'row', alignItems: 'center' },

    cardView: { paddingHorizontal: 16 },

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
