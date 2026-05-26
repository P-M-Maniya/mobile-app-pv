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
import { dropDownValues } from '../../../shared/app-helper';
import { useTheme } from '../../../shared/provider';

const validate = (values: Partial<FormValues>) => {
  const errors: Partial<FormValues> = {};

  if (!values.birth_date) {
    errors.birth_date = 'basicDetails.validation.birth_date_required';
  } else if (!constant.date.test(values.birth_date)) {
    errors.birth_date = 'basicDetails.validation.birth_date_invalid';
  }

  if (values.birth_time && !constant.time.test(values.birth_time)) {
    errors.birth_time = 'basicDetails.validation.birth_time_invalid';
  }

  if (!values.birth_place) {
    errors.birth_place = 'basicDetails.validation.village_required';
  }

  //  if (!values.marital_status_code) {
  //   errors.marital_status_code = 'basicDetails.validation.marital_status_code_required';
  // }

  return errors;
};

interface BasicDetailsProps {
  route: { params?: { isEdit?: boolean } };
}

const BasicDetails = ({ route }: BasicDetailsProps) => {
  const { isEdit = false } = route.params || {};

  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();

  const { maritalStatusMasterData } = masterStore();
  const { register_data, updateRegisterData } = authStore();
  const { userData, updateUserData } = userStore();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = (values: Partial<FormValues>) => {
    if (!isEdit) {
      updateRegisterData(values);
      navigation.navigate(screenConstant.ReligiousDetails);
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
        birth_date: register_data.birth_date,
        birth_time: register_data.birth_time,
        birth_place: register_data.birth_place,
        age: register_data.age,
        marital_status_code: register_data.marital_status_code,
      };
    }

    return {
      birth_date: userData.birth_date,
      birth_time: userData.birth_time,
      birth_place: userData.birth_place,
      age: userData.age.toString(),
      marital_status_code: userData.marital_status_code,
    };
  }, [register_data, userData, isEdit]);

  return (
    <Wrapper backgroundColor={currentTheme.colors.background} justify={'flex-start'}>
      <MultiStepForm
        data={{
          title: 'basicDetails.title',
          screenIcon: 'basic-details-1',
          fields: [
            {
              name: 'birth_date',
              label: 'basicDetails.fields.birth_date',
              type: 'date',
              keyboardType: 'number-pad',
              maxLength: 10,
              required: true,
            },
            {
              name: 'birth_time',
              label: 'basicDetails.fields.birth_time',
              type: 'textInput',
            },
            {
              name: 'birth_place',
              label: 'basicDetails.fields.birth_place',
              type: 'textInput',
              required: true,
            },
            {
              name: 'age',
              label: 'basicDetails.fields.age',
              type: 'textInput',
              disable: true,
            },
            {
              name: 'marital_status_code',
              label: 'basicDetails.fields.marital_status_code',
              type: 'dropDown',
              selectionLimit: 1,
              data: dropDownValues(
                maritalStatusMasterData,
                'marital_status_name',
                'marital_status_code',
              ),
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

export default BasicDetails;
