import { useNavigation } from '@react-navigation/native';
import { Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard } from 'react-native';

import Auth from '$api//auth';
import Button from '$components/button';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import Text from '$components/text';
import TextInput from '$components/textinput';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';
import { authStore } from '$zustand/auth';

import { screenConstant } from '../../navigation/utils';
import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

import createStyles from './styles';

const ForgotPasswordScreen = ({ route }: any) => {
  const { mobNumber } = route.params;
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();
  const [behaviour, setBehaviour] = useState<'height' | undefined>('height');
  const styles = createStyles({ currentTheme });
  const appStyles = appStyle();
  const { t } = useTranslation();
  const { appsKey } = authStore();

  useEffect(() => {
    const showListener = Keyboard.addListener('keyboardDidShow', () => {
      setBehaviour('height');
    });
    const hideListener = Keyboard.addListener('keyboardDidHide', () => {
      setBehaviour(undefined);
    });

    return () => {
      showListener.remove();
      hideListener.remove();
    };
  }, []);

  const validate = (values: { newPassword: string; confirmPassword: string }) => {
    const errors: { newPassword?: string; confirmPassword?: string } = {};

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!values.newPassword) {
      errors.newPassword = t('loginValidation.newPasswordIsRequired');
    } else if (!passwordRegex.test(values.newPassword)) {
      errors.newPassword = t('loginValidation.passwordMustMeetRequirements');
    }

    if (!values.confirmPassword) {
      errors.confirmPassword = t('loginValidation.confirmPasswordIsRequired');
    } else if (values.confirmPassword !== values.newPassword) {
      errors.confirmPassword = t('loginValidation.passwordsDoNotMatch');
    }

    return errors;
  };

  const handleResetPassword = (values: { newPassword: string; confirmPassword: string }) => {
    Keyboard.dismiss();
    const params = {
      phone_number: Number(mobNumber),
      user_password: values.confirmPassword,
      apps_code: appsKey[0].apps_code,
    };

    Auth.forgotPassword(params)
      .then(() => {
        showToast('success', t('toastMsg.passwordChange'));
        navigation.navigate(screenConstant.Login);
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
        {t('setNewPassword')}
      </Text>
      <Spacer height={50} />

      <Formik
        initialValues={{ newPassword: '', confirmPassword: '' }}
        validate={validate}
        onSubmit={handleResetPassword}>
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isValid }) => (
          <>
            <TextInput
              label={'newPassword'}
              value={values.newPassword}
              onChangeText={handleChange('newPassword')}
              onBlur={handleBlur('newPassword')}
              isPassword
              error={touched.newPassword && errors.newPassword ? errors.newPassword : undefined}
            />

            <Spacer height={10} />

            <TextInput
              label={'confirmPassword'}
              value={values.confirmPassword}
              onChangeText={handleChange('confirmPassword')}
              onBlur={handleBlur('confirmPassword')}
              isPassword
              error={
                touched.confirmPassword && errors.confirmPassword
                  ? errors.confirmPassword
                  : undefined
              }
            />
            <Spacer height={20} />

            <Button
              title={t('submit')}
              onPress={handleSubmit}
              backgroundColor={currentTheme.colors.primary}
            />
            <Spacer />
            <HStack style={styles.signInButton}>
              <Text textVariant="caption-bold" translationKey="doYouHaveAnAccount" />
              <Button
                backgroundColor={currentTheme.colors.background}
                onPress={() => navigation.navigate(screenConstant.Login)}
                title={t('signIn')}
                textStyle={styles.signInText}
              />
            </HStack>
          </>
        )}
      </Formik>
    </Wrapper>
  );
};

export default ForgotPasswordScreen;
