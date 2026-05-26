import { useNavigation } from '@react-navigation/native';
import { Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, KeyboardAvoidingView, ScrollView } from 'react-native';

import Auth from '$api//auth';
import Button from '$components/button';
import CommonHeader from '$components/header';
import Spacer from '$components/stack/spacer';
import Text from '$components/text';
import TextInput from '$components/textinput';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';
import { authStore } from '$zustand/auth';
import { userStore } from '$zustand/user';

import { screenConstant } from '../../navigation/utils';
import constant from '../../shared/app-constant';
import { clearAllExcept } from '../../shared/app-helper';
import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

const ResetPasswordScreen = () => {
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();
  const [behaviour, setBehaviour] = useState<'height' | undefined>('height');
  const appStyles = appStyle();
  const { t } = useTranslation();
  const { appsKey } = authStore();
  const { userData } = userStore();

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

  const validate = (values: {
    oldPassword: string;
    newPassword: string;
    confirmPassword: string;
  }) => {
    const errors: { oldPassword?: string; newPassword?: string; confirmPassword?: string } = {};
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!values.oldPassword) {
      errors.oldPassword = t('loginValidation.oldPasswordIsRequired');
    } else if (!passwordRegex.test(values.oldPassword)) {
      errors.oldPassword = t('loginValidation.passwordMustMeetRequirements');
    }

    if (!values.newPassword) {
      errors.newPassword = t('loginValidation.newPasswordIsRequired');
    } else if (!passwordRegex.test(values.newPassword)) {
      errors.newPassword = t('loginValidation.passwordMustMeetRequirements');
    } else if (values.newPassword === values.oldPassword) {
      errors.newPassword = t('loginValidation.newPasswordMustBeDifferentFromOldPassword');
    }

    if (!values.confirmPassword) {
      errors.confirmPassword = t('loginValidation.confirmPasswordIsRequired');
    } else if (values.confirmPassword !== values.newPassword) {
      errors.confirmPassword = t('loginValidation.passwordsDoNotMatch');
    }

    return errors;
  };

  const handleResetPassword = (values: {
    oldPassword: string;
    newPassword: string;
    confirmPassword: string;
  }) => {
    Keyboard.dismiss();
    const params = {
      phone_number: Number(userData.phone_number),
      old_password: values.oldPassword,
      new_password: values.confirmPassword,
      apps_code: appsKey[0].apps_code,
    };

    Auth.resetPassword(params)
      .then(() => {
        clearAllExcept();
        showToast('success', t('toastMsg.passwordChange'));
        navigation.navigate(screenConstant.Login);
      })
      .catch(error => {
        showToast('error', error.data.message);
      });
  };

  return (
    <Wrapper justify="flex-start" backgroundColor={currentTheme.colors.background}>
      <CommonHeader title={t('resetPassword')} showBack />

      <KeyboardAvoidingView
        behavior={constant.isIOS ? 'padding' : behaviour}
        keyboardVerticalOffset={constant.isANDROID ? 40 : 0}
        style={[appStyles.fullScreen, appStyles.paddingHorizontal]}>
        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <Spacer height={100} />

          <Formik
            initialValues={{ oldPassword: '', newPassword: '', confirmPassword: '' }}
            validate={validate}
            onSubmit={handleResetPassword}>
            {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isValid }) => (
              <>
                <TextInput
                  label={'oldPassword'}
                  value={values.oldPassword}
                  onChangeText={handleChange('oldPassword')}
                  onBlur={handleBlur('oldPassword')}
                  isPassword
                  error={touched.oldPassword && errors.oldPassword ? errors.oldPassword : undefined}
                />
                <Spacer height={10} />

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
                  title={t('resetPassword')}
                  onPress={handleSubmit}
                  backgroundColor={currentTheme.colors.primary}
                />
              </>
            )}
          </Formik>
        </ScrollView>
      </KeyboardAvoidingView>
    </Wrapper>
  );
};

export default ResetPasswordScreen;
