import { useNavigation } from '@react-navigation/native';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import Auth from '$api//auth';
import { UserData } from '$api//auth/models.tsx';
import MultiStepForm from '$components/multiStepAuthForm';
import { FormValues } from '$components/multiStepAuthForm/utils.ts';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';
import { authStore } from '$zustand/auth';
import { masterStore } from '$zustand/master';
import { userStore } from '$zustand/user';

import { screenConstant } from '../../../navigation/utils.ts';
import constant from '../../../shared/app-constant';
import { convertToCodes, dropDownValues } from '../../../shared/app-helper';
import { useTheme } from '../../../shared/provider';

const validate = (values: Partial<FormValues>) => {
  const errors: Partial<FormValues> = {};

  if (values.reference_phone_number && String(values.reference_phone_number).length !== 10) {
    errors.reference_phone_number = 'generalInformation.validation.phone_number_length';
  } else if (
    values.reference_phone_number &&
    !constant.contactRegex.test(String(values.reference_phone_number))
  ) {
    errors.reference_phone_number = 'generalInformation.validation.phone_number_invalid';
  }

  return errors;
};

interface OtherDetailsProps {
  route: { params?: { isEdit?: boolean } };
}

const OtherDetails = ({ route }: OtherDetailsProps) => {
  const { isEdit = false } = route.params || {};

  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();

  const { hobbyMasterData } = masterStore();
  const { register_data, updateRegisterData } = authStore();
  const { userData, updateUserData } = userStore();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = (values: Partial<FormValues>) => {
    if (!isEdit) {
      updateRegisterData(values);
      navigation.navigate(screenConstant.MediaDetails);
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

  const handlePrevious = () => {
    navigation.goBack();
  };

  const initialValues = useMemo(() => {
    if (!isEdit) {
      return {
        reference_name: register_data.reference_name,
        reference_phone_number: register_data.reference_phone_number,
        user_hobby: register_data.user_hobby,
        about_self: register_data.about_self,
      };
    }

    return {
      reference_name: userData.reference_name,
      reference_phone_number: userData.reference_phone_number,
      user_hobby: convertToCodes(userData.user_hobby, 'hobby_code', false),
      about_self: userData.about_self,
    };
  }, [register_data, userData, isEdit]);

  return (
    <Wrapper backgroundColor={currentTheme.colors.background} justify={'flex-start'}>
      <MultiStepForm
        data={{
          title: 'otherDetails.title',
          screenIcon: 'other-info',
          fields: [
            {
              name: 'reference_name',
              label: 'otherDetails.fields.reference_name',
              type: 'textInput',
            },
            {
              name: 'reference_phone_number',
              label: 'otherDetails.fields.reference_phone_number',
              type: 'textInput',
              keyboardType: 'number-pad',
              maxLength: 10,
            },
            {
              name: 'user_hobby',
              label: 'otherDetails.fields.user_hobby',
              type: 'dropDown',
              searchable: true,
              data: dropDownValues(hobbyMasterData, 'hobby_name', 'hobby_code'),
            },
            {
              name: 'about_self',
              label: 'otherDetails.fields.about_self',
              type: 'textInput',
              multiLine: true,
            },
          ],
        }}
        initialValues={initialValues}
        leftButtonTranslationKey={isEdit ? 'back' : undefined}
        rightButtonTranslationKey={isEdit ? 'submit' : undefined}
        isLoading={isLoading}
        validate={validate}
        onSubmit={handleSubmit}
        onPrevious={handlePrevious}
      />
    </Wrapper>
  );
};

export default OtherDetails;
