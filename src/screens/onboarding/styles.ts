import { StyleSheet } from 'react-native';

import constant from '../../shared/app-constant';
import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: currentTheme.colors.primary,
    },
    skipButton: { position: 'absolute', right: 16, zIndex: 1 },
    getStartButton: { width: 100, position: 'absolute', right: 16 },

    heartIconContainer: {
      position: 'absolute',
      margin: -4,
      borderRadius: 15,
      width: 30,
      height: 30,
      justifyContent: 'center',
      alignItems: 'center',
    },

    slide: {
      flex: 1,
      width: constant.screenWidth,
      overflow: 'hidden',
    },
    backgroundCircle: {
      width: constant.screenWidth * 1.2,
      height: constant.screenWidth * 1.2,
      borderRadius: constant.screenWidth * 1.1,
      marginLeft: -(constant.screenWidth / 2.5),
      marginTop: -(constant.screenWidth / 3),
      backgroundColor: currentTheme.colors.secondary,
    },

    profile: {
      width: constant.screenWidth * 0.18,
      height: constant.screenWidth * 0.18,
      alignSelf: 'flex-end',
    },
    profile1: { top: 0, right: constant.screenWidth * 0.35 },
    profile2: { top: constant.screenWidth * 0.053, right: constant.screenWidth * 0.133 },
    profile3: { top: constant.screenWidth * 0.133, right: constant.screenWidth * 0.35 },
    profile4: { top: constant.screenWidth * 0.213, right: constant.screenWidth * 0.55 },
    profile5: { top: constant.screenWidth * 0.107, right: constant.screenWidth * 0.267 },
    profileImage: {
      width: '100%',
      height: '100%',
      borderRadius: 40,
      borderWidth: 3,
      borderColor: currentTheme.colors.white,
    },
    coupleImage: {
      width: constant.screenWidth / 2.2,
      height: constant.screenHeight / 4.6,
      borderRadius: constant.screenHeight / 5,
    },
    foreverLoveImage: {
      width: constant.screenWidth / 1.5,
      height: constant.screenHeight / 2.4,
      marginLeft: constant.screenWidth * 0.38,
    },
    maleImage: {
      marginRight: -20,
      zIndex: 1,
    },
    femaleImage: {
      marginLeft: -20,
      zIndex: 2,
    },
    connectingHeart: {
      position: 'absolute',
      zIndex: 3,
      alignItems: 'center',
      justifyContent: 'center',
    },
    connectingHeartText: {
      width: 70,
      height: 50,
    },

    textContainer: {
      paddingHorizontal: 50,
      alignItems: 'flex-start',
    },

    dot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      marginHorizontal: 5,
    },
    activeDot: {
      backgroundColor: currentTheme.colors.white,
    },
    inactiveDot: {
      backgroundColor: 'rgba(255, 255, 255, 0.5)',
    },
  });
};

export default createStyles;
