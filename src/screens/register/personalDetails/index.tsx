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
import { dropDownValues } from '../../../shared/app-helper';
import { useTheme } from '../../../shared/provider';

const validate = () => {
  const errors: Partial<FormValues> = {};
  // if (!values.height_code) {
  //   errors.height_code = 'personalDetails.validation.height_code_required';
  // }
  // if (!values.weight_code) {
  //   errors.weight_code = 'personalDetails.validation.weight_code_required';
  // }
  // if (!values.financial_class_code) {
  //   errors.financial_class_code = 'personalDetails.validation.financial_class_code_required';
  // }
  // if (!values.family_type_code) {
  //   errors.family_type_code = 'personalDetails.validation.family_type_code_required';
  // }
  // if (!values.pin_code) {
  //   errors.pin_code = 'personalDetails.validation.pin_code_required';
  // }
  // if (!values.state) {
  //   errors.state = 'personalDetails.validation.state_required';
  // }
  return errors;
};

interface PersonalDetailsProps {
  route: { params?: { isEdit?: boolean } };
}

const PersonalDetails = ({ route }: PersonalDetailsProps) => {
  const { isEdit = false } = route.params || {};

  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();

  const { heightMasterData, weightMasterData, financialClassMasterData, familyTypeMasterData } =
    masterStore();
  const { register_data, updateRegisterData } = authStore();
  const { userData, updateUserData } = userStore();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = (values: Partial<FormValues>) => {
    if (!isEdit) {
      updateRegisterData(values);
      navigation.navigate(screenConstant.FamilyBackground);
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
        height_code: register_data.height_code,
        weight_code: register_data.weight_code,
        financial_class_code: register_data.financial_class_code,
        family_type_code: register_data.family_type_code,
        disability: register_data.disability,
        address: register_data.address,
        pin_code: register_data.pin_code,
        state: register_data.state,
        city: register_data.city,
      };
    }

    return {
      height_code: userData.height_code,
      weight_code: userData.weight_code,
      financial_class_code: userData.financial_class_code,
      family_type_code: userData.family_type_code,
      disability: userData.disability,
      address: userData.address,
      pin_code: userData.pin_code,
      state: userData.state,
      city: userData.city,
    };
  }, [register_data, userData, isEdit]);

  return (
    <Wrapper backgroundColor={currentTheme.colors.background} justify={'flex-start'}>
      <MultiStepForm
        data={{
          title: 'personalDetails.title',
          screenIcon: 'personal-details',
          fields: [
            {
              name: 'height_code',
              label: 'personalDetails.fields.height_code',
              type: 'dropDown',
              selectionLimit: 1,
              data: dropDownValues(heightMasterData, 'height_ft', 'height_code'),
            },
            {
              name: 'weight_code',
              label: 'personalDetails.fields.weight_code',
              type: 'dropDown',
              selectionLimit: 1,
              data: dropDownValues(weightMasterData, 'weight_kg', 'weight_code'),
            },
            {
              name: 'disability',
              label: 'personalDetails.fields.disability',
              type: 'checkbox',
            },
            {
              name: 'financial_class_code',
              label: 'personalDetails.fields.financial_class_code',
              type: 'dropDown',
              selectionLimit: 1,
              data: dropDownValues(
                financialClassMasterData,
                'financial_class_name',
                'financial_class_code',
              ),
            },
            {
              name: 'family_type_code',
              label: 'personalDetails.fields.family_type_code',
              type: 'dropDown',
              selectionLimit: 1,
              data: dropDownValues(familyTypeMasterData, 'family_type_name', 'family_type_code'),
            },
            {
              name: 'address',
              label: 'personalDetails.fields.address',
              type: 'textInput',
            },
            {
              name: 'pin_code',
              label: 'personalDetails.fields.pin_code',
              keyboardType: 'number-pad',
              type: 'textInput',
              maxLength: 6,
            },
            {
              name: 'state',
              label: 'personalDetails.fields.state',
              type: 'textInput',
              disable: true,
            },
            {
              name: 'city',
              label: 'personalDetails.fields.city',
              type: 'textInput',
              disable: true,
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

export default PersonalDetails;
