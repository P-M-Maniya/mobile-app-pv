import { useNavigation } from '@react-navigation/native';
import { Formik } from 'formik';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard } from 'react-native';

import Auth from '$api//auth';
import { OtpVerifyProps, SendOtpProps } from '$api//auth/models';
import Button from '$components/button';
import OTPVerificationModal from '$components/OTPModal';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import Text from '$components/text';
import TextInput from '$components/textinput';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';
import { authStore } from '$zustand/auth';

import { screenConstant } from '../../navigation/utils';
import constant from '../../shared/app-constant';
import { onAlert } from '../../shared/app-helper';
import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

import createStyles from './styles';

const NumberVerifyScreen = () => {
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();
  const styles = createStyles({ currentTheme });
  const appStyles = appStyle();
  const { t } = useTranslation();
  const { appsKey } = authStore();

  const [isOtpModalVisible, setOtpModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState<string>('');

  const handleVerifyOTP = async (otp: string) => {
    setIsLoading(true);
    try {
      const params: OtpVerifyProps = {
        phone_number: Number(phoneNumber),
        otp: Number(otp),
        is_otp_verify: 0,
        is_forgot: true,
        apps_code: appsKey[0].apps_code,
      };
      Auth.otpVerify(params)
        .then(() => {
          showToast('success', t('toastMsg.OTPVerify'));
          setOtpModalVisible(false);
          navigation.navigate(screenConstant.ForgotPassword, { mobNumber: phoneNumber });
        })
        .catch(error => {
          showToast('error', error.data.message);
        });
    } catch {
      onAlert('Error', 'Failed to verify OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      const params: SendOtpProps = {
        phone_number: Number(phoneNumber),
        is_otp_verify: 0,
        is_forgot: true,
        apps_code: appsKey[0].apps_code,
      };
      Auth.otpSend(params)
        .then(() => {
          showToast('success', t('toastMsg.OTPSent'));
        })
        .catch(error => {
          showToast('error', error.data.message);
        });
    } catch {
      onAlert('Error', 'Failed to resend OTP. Please try again.');
    }
  };

  const validate = (values: { mobileNo: string }) => {
    const errors: { mobileNo?: string } = {};

    if (!values.mobileNo) {
      errors.mobileNo = t('loginValidation.mobileNumberIsRequired');
    } else if (String(values.mobileNo).length !== 10) {
      errors.mobileNo = t('loginValidation.phone_number_length');
    } else if (!constant.contactRegex.test(String(values.mobileNo))) {
      errors.mobileNo = t('loginValidation.phone_number_invalid');
    }

    return errors;
  };

  const handleVerify = (values: { mobileNo: string }) => {
    setPhoneNumber(`${values.mobileNo}`);
    Keyboard.dismiss();

    const params: SendOtpProps = {
      phone_number: Number(values.mobileNo),
      is_otp_verify: 0,
      is_forgot: true,
      apps_code: appsKey[0].apps_code,
    };
    Auth.otpSend(params)
      .then(() => {
        showToast('success', t('toastMsg.OTPSent'));

        setOtpModalVisible(true);
      })
      .catch(error => {
        showToast('error', error.data.message);
      });
  };

  return (
    <Wrapper
      justify="flex-start"
      backgroundColor={currentTheme.colors.background}
      style={appStyles.paddingHorizontal}>
      <Spacer height={100} />
      <Text textVariant="title" color={currentTheme.colors.primary} style={styles.title}>
        {t('forgotPasswordTitle')}
      </Text>
      <Spacer height={50} />

      <Formik initialValues={{ mobileNo: '' }} validate={validate} onSubmit={handleVerify}>
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <>
            <TextInput
              label={'mobileNumber'}
              value={values.mobileNo}
              onChangeText={handleChange('mobileNo')}
              onBlur={handleBlur('mobileNo')}
              keyboardType="number-pad"
              error={touched.mobileNo && errors.mobileNo ? errors.mobileNo : undefined}
              maxLength={10}
            />

            <Spacer height={20} />
            <Button
              title={t('send')}
              onPress={handleSubmit}
              backgroundColor={currentTheme.colors.primary}
            />
          </>
        )}
      </Formik>
      <OTPVerificationModal
        isVisible={isOtpModalVisible}
        onClose={() => setOtpModalVisible(false)}
        phoneNumber={phoneNumber}
        onVerify={handleVerifyOTP}
        onResendOTP={handleResendOTP}
        isLoading={isLoading}
      />
      <Spacer />
      <HStack style={styles.backButton}>
        <Text textVariant="caption-bold" translationKey="doYouHaveAnAccount" />
        <Button
          backgroundColor={currentTheme.colors.background}
          onPress={() => navigation.navigate(screenConstant.Login)}
          title={t('signIn')}
          textStyle={styles.backButtonText}
        />
      </HStack>
    </Wrapper>
  );
};

export default NumberVerifyScreen;
