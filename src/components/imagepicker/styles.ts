import { StyleSheet } from 'react-native';

import constant from '../../shared/app-constant';
import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
  bottom: number;
}

const createStyles = ({ currentTheme, bottom }: IProps) => {
  return StyleSheet.create({
    avatarPlaceholder: {
      alignItems: 'center',
      marginBottom: 20,
    },
    avatarCircle: {
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: currentTheme.colors.border,
      marginBottom: 10,
    },
    selectedImageWrapper: {
      position: 'relative',
    },
    selectedImage: {
      width: 120,
      height: 120,
      borderRadius: 60,
      marginTop: 10,
    },
    selectedImage2: {
      height: 200,
      borderRadius: 10,
      marginTop: 10,
    },
    removeButtonSingle: {
      position: 'absolute',
      top: 8,
      right: 8,
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: currentTheme.colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    uploadButton: {
      borderWidth: 2,
      borderColor: currentTheme.colors.border,
      borderStyle: 'dashed',
      borderRadius: 12,
      padding: 30,
      alignItems: 'center',
      marginTop: 10,
    },
    uploadIcon: {
      width: 50,
      height: 50,
      borderRadius: 25,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 10,
    },
    uploadButtonText: {
      marginBottom: 5,
      textAlign: 'center',
    },
    imageGrid: {
      flexWrap: 'wrap',
      marginTop: 10,
    },
    thumbnailImage: {
      width: 100,
      height: 125,
      borderRadius: 8,
      margin: 8,
    },
    removeButton: {
      position: 'absolute',
      top: 0,
      right: 0,
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: currentTheme.colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    removeButtonText: {
      color: currentTheme.colors.background,
      fontSize: 16,
    },
    containerStyle: { paddingBottom: constant.isIOS ? bottom : 16 },
    optionBtn: {
      flex: 1,
      height: 100,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 8,
      backgroundColor: currentTheme.colors.border,
    },
  });
};

export default createStyles;
