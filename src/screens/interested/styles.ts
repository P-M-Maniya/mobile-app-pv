import { StyleSheet } from 'react-native';

import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
  isInterestedByMeActive: boolean;
  isInterestedInYouActive: boolean;
}

const createStyles = ({
  currentTheme,
  isInterestedByMeActive,
  isInterestedInYouActive,
}: IProps) => {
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

    profileImage: { height: 85, width: 85, borderRadius: 75 },

    secondProfileView: { flex: 2.5 },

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

    inYouTab: {
      backgroundColor: isInterestedInYouActive
        ? currentTheme.colors.secondary
        : currentTheme.colors.border,
      height: 35,
      alignItems: 'center',
      justifyContent: 'center',
      borderTopLeftRadius: 25,
      borderBottomLeftRadius: 25,
      borderWidth: isInterestedInYouActive ? 2 : 1,
      borderColor: isInterestedInYouActive
        ? currentTheme.colors.primary
        : currentTheme.colors.border,
    },

    byMeTab: {
      backgroundColor: isInterestedByMeActive
        ? currentTheme.colors.secondary
        : currentTheme.colors.border,
      height: 35,
      alignItems: 'center',
      justifyContent: 'center',
      borderTopRightRadius: 25,
      borderBottomRightRadius: 25,
      borderWidth: isInterestedByMeActive ? 2 : 1,
      borderColor: isInterestedByMeActive
        ? currentTheme.colors.primary
        : currentTheme.colors.border,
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
