import { useNavigation } from '@react-navigation/native';
import { Formik } from 'formik';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard } from 'react-native';

import Auth from '$api//auth';
import { deviceDetailProp, LoginProps } from '$api//auth/models';
import Button from '$components/button';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import Text from '$components/text';
import TextInput from '$components/textinput';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';
import { userStore } from '$zustand/user';

import { screenConstant } from '../../navigation/utils';
import constant from '../../shared/app-constant';
import { getItem, storageKey } from '../../shared/app-helper';
import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

import createStyles from './styles';

const LoginScreen = () => {
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();

  const { t } = useTranslation();
  const styles = createStyles({ currentTheme });
  const appStyles = appStyle();
  const { updateUserData } = userStore();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const validate = (values: { mobileNo: string; password: string }) => {
    const errors: { mobileNo?: string; password?: string } = {};

    if (!values.mobileNo) {
      errors.mobileNo = t('loginValidation.mobileNumberIsRequired');
    } else if (String(values.mobileNo).length !== 10) {
      errors.mobileNo = t('loginValidation.phone_number_length');
    } else if (!constant.contactRegex.test(String(values.mobileNo))) {
      errors.mobileNo = t('loginValidation.phone_number_invalid');
    }

    if (!values.password) {
      errors.password = t('loginValidation.passwordIsRequired');
    }

    return errors;
  };

  const handleLogin = async (values: { mobileNo: string; password: string }) => {
    Keyboard.dismiss();
    const deviceDetails: deviceDetailProp | undefined = await getItem(storageKey.deviceDetails);

    if (deviceDetails) {
      setIsLoading(true);

      const params: LoginProps = {
        phone_number: Number(values.mobileNo),
        user_password: values.password,
        device_details: {
          name: deviceDetails.name,
          device_unique_id: deviceDetails.device_unique_id,
          device_type: deviceDetails.device_type,
          device_model: deviceDetails.model,
          device_os_version: deviceDetails.version,
        },
      };

      Auth.userLogin(params)
        .then(res => {
          setIsLoading(false);
          updateUserData(res.data[0]);

          if (res.data && constant.isAdmin(res.data[0].user_category_name)) {
            showToast('success', t('toastMsg.loginSuccessfullyAd'));
            navigation.replace(screenConstant.AdminBottomNavigation);
          } else {
            showToast('success', t('toastMsg.loginSuccessfully'));
            navigation.replace(screenConstant.BottomTabNavigator);
          }
        })
        .catch(error => {
          showToast('error', error.data.message);
          setIsLoading(false);
        });
    }
  };

  return (
    <Wrapper
      justify="flex-start"
      backgroundColor={currentTheme.colors.background}
      style={appStyles.paddingHorizontal}>
      <Spacer height={100} />
      <Text textVariant="title" color={currentTheme.colors.primary} style={styles.title}>
        {t('signIn')}
      </Text>

      <Spacer height={50} />

      <Formik
        initialValues={{ mobileNo: '', password: '' }}
        validate={validate}
        onSubmit={handleLogin}>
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
            <Spacer height={10} />
            <TextInput
              label={'password'}
              value={values.password}
              onChangeText={handleChange('password')}
              onBlur={handleBlur('password')}
              isPassword
              error={touched.password && errors.password ? errors.password : undefined}
            />
            <Spacer height={10} />

            <HStack justify="flex-end">
              <Text
                textVariant="body"
                color={currentTheme.colors.text}
                style={styles.forgotPasswordText}
                onPress={() => {
                  navigation.navigate(screenConstant.NumberVerify);
                }}>
                {t('forgotPassword')}
              </Text>
            </HStack>
            <Spacer height={20} />

            <Button
              loading={isLoading}
              title={t('login')}
              onPress={handleSubmit}
              backgroundColor={currentTheme.colors.primary}
            />
            <Spacer />

            <HStack style={styles.signInButton}>
              <Text
                color={currentTheme.colors.text}
                textVariant="caption-bold"
                translationKey="ifYouHaveNotAlreadyRegisteredSignUp"
              />
              <Button
                backgroundColor={currentTheme.colors.background}
                onPress={() => navigation.navigate(screenConstant.Register)}
                title={t('signUp')}
                textStyle={styles.signInText}
              />
            </HStack>
          </>
        )}
      </Formik>
    </Wrapper>
  );
};

export default LoginScreen;
