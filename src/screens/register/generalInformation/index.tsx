import { useNavigation } from '@react-navigation/native';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import Auth from '$api//auth';
import { OtpVerifyProps, SendOtpProps, UserData } from '$api//auth/models.tsx';
import MultiStepForm from '$components/multiStepAuthForm';
import { FormStep, FormValues } from '$components/multiStepAuthForm/utils.ts';
import OTPVerificationModal from '$components/OTPModal';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';
import {
  BASE_FIELDS,
  FORM_FIELDS,
  GeneralInformationProps,
} from '$screens/register/generalInformation/utils.ts';
import { authStore } from '$zustand/auth';
import { userStore } from '$zustand/user';

import { screenConstant } from '../../../navigation/utils.ts';
import constant from '../../../shared/app-constant';
import { useTheme } from '../../../shared/provider';

const GeneralInformation: React.FC<GeneralInformationProps> = ({ route }) => {
  const { isEdit = false } = route.params || {};

  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();
  const { appsKey, register_data, updateRegisterData } = authStore();
  const { userData, updateUserData } = userStore();
  const [otpModal, setOtpModal] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const initialValues = useMemo(() => {
    if (!isEdit) {
      return {
        first_name: register_data.first_name,
        middle_name: register_data.middle_name,
        last_name: register_data.last_name,
        phone_number: register_data.phone_number,
        user_password: register_data.user_password,
        gender_code: register_data.gender_code,
        user_password_confirm: register_data.user_password_confirm,
      };
    }

    return {
      first_name: userData.first_name,
      last_name: userData.last_name,
      gender_code: userData.gender_code,
    };
  }, [register_data, userData, isEdit]);

  const sendOTP = (_phone_number?: number | string) => {
    const params: SendOtpProps = {
      phone_number: Number(_phone_number),
      is_otp_verify: 0,
      is_forgot: false,
      apps_code: appsKey[0].apps_code,
    };

    Auth.otpSend(params)
      .then(() => setOtpModal(true))
      .catch(error => showToast('error', error.data.message));
  };

  const verifyOTP = (otp: string) => {
    const params: OtpVerifyProps = {
      phone_number: Number(register_data.phone_number),
      otp: Number(otp),
      is_otp_verify: 0,
      is_forgot: false,
      apps_code: appsKey[0].apps_code,
    };

    Auth.otpVerify(params)
      .then(() => {
        showToast('success', t('toastMsg.OTPVerify'));
        setTimeout(() => {
          setOtpModal(false);
          navigation.replace(screenConstant.IdVerification);
        }, 1000);
      })
      .catch(error => showToast('error', error.data.message));
  };

  const validate = (values: Partial<FormValues>): Partial<FormValues> => {
    const errors: Partial<FormValues> = {};

    if (!values.first_name) {
      errors.first_name = 'generalInformation.validation.first_name_required';
    }

    if (!values.last_name) {
      errors.last_name = 'generalInformation.validation.last_name_required';
    }

    if (!values.gender_code) {
      errors.gender_code = 'basicDetails.validation.gender_code_required';
    }
    if (!isEdit) {
      // if (!values.middle_name) {
      //   errors.middle_name = 'generalInformation.validation.middle_name_required';
      // }

      if (!values.phone_number) {
        errors.phone_number = 'generalInformation.validation.phone_number_required';
      } else if (String(values.phone_number).length !== 10) {
        errors.phone_number = 'generalInformation.validation.phone_number_length';
      } else if (!constant.contactRegex.test(String(values.phone_number))) {
        errors.phone_number = 'generalInformation.validation.phone_number_invalid';
      }

      if (!values.user_password) {
        errors.user_password = 'generalInformation.validation.user_password_required';
      } else if (!constant.passwordRegex.test(values.user_password)) {
        errors.user_password = 'generalInformation.validation.user_password_invalid';
      }

      if (!values.user_password_confirm) {
        errors.user_password_confirm =
          'generalInformation.validation.user_password_confirm_required';
      } else if (values.user_password_confirm !== values.user_password) {
        errors.user_password_confirm =
          'generalInformation.validation.user_password_confirm_mismatch';
      }
    }

    return errors;
  };

  const handleSubmit = (values: Partial<FormValues>) => {
    if (!isEdit) {
      updateRegisterData(values);
      sendOTP(values.phone_number);
    } else {
      setIsLoading(true);

      Auth.updateUserProfile({
        ...userData,
        ...values,
      } as UserData)
        .then(response => {
          setIsLoading(true);
          updateUserData(response.data[0]);
          showToast('success', t('toastMsg.profileDetailsUpdatedSuccessfully'));
          navigation.goBack();
        })
        .catch(error => {
          setIsLoading(false);
          showToast('error', '', error.data.message);
        });
    }
  };

  const formStep: FormStep = useMemo(
    () => ({
      title: 'generalInformation.title',
      screenIcon: 'general-information',
      fields: isEdit ? BASE_FIELDS : FORM_FIELDS,
    }),
    [isEdit],
  );

  return (
    <Wrapper backgroundColor={currentTheme.colors.background} justify={'flex-start'}>
      <MultiStepForm
        data={formStep}
        initialValues={initialValues}
        validate={validate}
        leftButtonTranslationKey={isEdit ? 'back' : 'login'}
        rightButtonTranslationKey={isEdit ? 'submit' : undefined}
        onPrevious={() => navigation.goBack()}
        onSubmit={handleSubmit}
        isLoading={isLoading}
      />
      <OTPVerificationModal
        isVisible={otpModal}
        onClose={() => setOtpModal(false)}
        onVerify={verifyOTP}
        onResendOTP={() => sendOTP(register_data.phone_number)}
      />
    </Wrapper>
  );
};

export default GeneralInformation;
