import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TextInput, TouchableOpacity, Keyboard } from 'react-native';

import BottomSheet from '$components/bottomsheet';
import Button from '$components/button';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import { showToast } from '$components/toast';

import { useTheme } from '../../shared/provider';

import createStyles from './styles';

interface OTPVerificationModalProps {
  isVisible: boolean;
  onClose: () => void;
  phoneNumber?: string;
  onVerify: (otp: string) => void;
  onResendOTP: () => void;
  isLoading?: boolean;
}

const OTPVerificationModal: React.FC<OTPVerificationModalProps> = ({
  isVisible,
  onClose,
  phoneNumber,
  onVerify,
  onResendOTP,
  isLoading = false,
}) => {
  const { t } = useTranslation();
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const { currentTheme } = useTheme();
  const styles = createStyles({ currentTheme });

  const inputRefs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isVisible && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isVisible, timer]);

  useEffect(() => {
    if (isVisible) {
      setTimer(60);
      setCanResend(false);
      setOtp(['', '', '', '']);
    }
  }, [isVisible]);

  const handleOtpChange = (value: string, index: number) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs[index + 1].current?.focus();
    }

    if (value && index === 3) {
      const completeOtp = newOtp.join('');
      if (completeOtp.length === 4) {
        Keyboard.dismiss();
        // handleVerify(completeOtp);
      }
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleVerify = (otpCode?: string) => {
    const otpToVerify = otpCode || otp.join('');
    if (otpToVerify.length !== 4) {
      showToast('error', t('toastPleaseEnter'));
      return;
    }
    onVerify(otpToVerify);
  };

  const handleResend = () => {
    if (canResend) {
      setTimer(60);
      setCanResend(false);
      setOtp(['', '', '', '']);
      onResendOTP();
      inputRefs[0].current?.focus();
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <BottomSheet isVisible={isVisible} onClose={onClose}>
      <VStack>
        <Text
          textAlign="center"
          color={currentTheme?.colors?.text}
          textVariant="title"
          size="1md"
          translationKey={'verifyPhoneNumber'}
        />
        <Spacer height={12} />

        <Text textVariant="caption-bold" style={styles.subtitle}>
          {t('enterFourDigitCode')}
          {phoneNumber && (
            <Text
              textVariant="caption-bold"
              color={currentTheme?.colors?.text}
              style={styles.phoneNumber}>{`\n${phoneNumber}`}</Text>
          )}
        </Text>

        <HStack style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={inputRefs[index]}
              style={[styles.otpInput, digit ? styles.otpInputFilled : styles.otpInputEmpty]}
              value={digit}
              onChangeText={value => handleOtpChange(value, index)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
              keyboardType="number-pad"
              maxLength={1}
              textAlign="center"
              editable={!isLoading}
              selectTextOnFocus
            />
          ))}
        </HStack>
        <Spacer height={30} />

        <VStack>
          {!canResend ? (
            <Text textVariant="caption-bold" style={styles.timerText}>
              {formatTime(timer)}
            </Text>
          ) : (
            <TouchableOpacity onPress={handleResend} style={styles.resendButton}>
              <Text textVariant="caption-bold" style={styles.resendText}>
                {t('resendOtp')}
              </Text>
            </TouchableOpacity>
          )}
        </VStack>

        <Spacer height={10} />

        <Text textVariant="caption-bold" style={styles.didntReceiveText}>
          {t('didntReceive')}
        </Text>

        <Button
          title={isLoading ? t('verifying') : t('continue')}
          style={(otp.join('').length !== 4 || isLoading) && styles.continueButtonDisabled}
          onPress={() => handleVerify()}
          disabled={otp.join('').length !== 4 || isLoading}
        />
      </VStack>
    </BottomSheet>
  );
};

export default OTPVerificationModal;
