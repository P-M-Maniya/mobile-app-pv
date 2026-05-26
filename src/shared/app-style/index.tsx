import { StyleSheet } from 'react-native';

import { Theme } from '../theme';

const appStyle = (currentTheme?: Theme) => {
  return StyleSheet.create({
    fullScreen: { flex: 1 },
    flexGrow: { flexGrow: 1 },
    overFlowHidden: { overflow: 'hidden' },
    paddingHorizontal: { paddingLeft: 16, paddingRight: 16 },
    smallShadow: {
      elevation: 1,
      shadowColor: currentTheme?.colors.black,
      shadowOffset: {
        height: 1,
        width: 0,
      },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },

    mediumShadow: {
      elevation: 2,
      shadowColor: currentTheme?.colors.black,

      shadowOffset: {
        height: 1,
        width: 0,
      },
      shadowOpacity: 0.3,
      shadowRadius: 4,
    },

    highShadow: {
      elevation: 3,
      shadowColor: currentTheme?.colors.black,

      shadowOffset: {
        height: 1,
        width: 0,
      },
      shadowOpacity: 0.5,
      shadowRadius: 6,
    },
  });
};

export default appStyle;
