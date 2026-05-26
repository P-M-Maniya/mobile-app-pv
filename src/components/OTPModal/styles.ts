import { StyleSheet } from 'react-native';

import { getFontFamily, getFontSize } from '$components/text/utils';

import { Theme } from '../../shared/theme';

interface IProps {
  currentTheme: Theme;
}

const createStyles = ({ currentTheme }: IProps) => {
  return StyleSheet.create({
    iconContainer: {
      marginBottom: 24,
      marginTop: 16,
    },
    lockText: {
      fontSize: 24,
    },
    subtitle: {
      fontSize: 16,
      color: currentTheme.colors.text,
      textAlign: 'center',
      lineHeight: 25,
      marginBottom: 32,
    },
    phoneNumber: {
      fontSize: 18,
    },
    otpContainer: {
      justifyContent: 'space-between',
      width: '100%',
      paddingHorizontal: 20,
    },
    otpInput: {
      width: 56,
      height: 56,
      borderWidth: 2,
      borderRadius: 12,
      fontSize: getFontSize('1md'),
      fontFamily: getFontFamily('semibold'),
      color: currentTheme?.colors?.text,
    },
    otpInputEmpty: {
      borderColor: currentTheme.colors.border,
      backgroundColor: currentTheme?.colors?.background,
    },
    otpInputFilled: {
      borderColor: currentTheme?.colors?.primary,
      backgroundColor: currentTheme?.colors?.white,
    },
    timerText: {
      fontSize: 16,
      color: currentTheme.colors.text,
      textAlign: 'center',
    },
    resendButton: {
      // padding: 4,
    },
    resendText: {
      fontSize: 16,
      color: currentTheme?.colors?.primary,
      fontWeight: '600',
      textAlign: 'center',
    },
    didntReceiveText: {
      fontSize: 14,
      color: currentTheme.colors.text,
      marginBottom: 32,
      textAlign: 'center',
    },
    continueButtonDisabled: {
      backgroundColor: currentTheme.colors.border,
    },
    continueButtonTextDisabled: {
      color: currentTheme.colors.text,
    },
  });
};

export default createStyles;
