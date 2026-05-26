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
import { userStore } from '$zustand/user';

import { screenConstant } from '../../../navigation/utils.ts';
import { useTheme } from '../../../shared/provider';

const validate = () => {
  const errors: Partial<FormValues> = {};
  // if (!values.father_name) {
  //   errors.father_name = 'familyBackground.validation.father_name_required';
  // }
  // if (!values.mother_name) {
  //   errors.mother_name = 'familyBackground.validation.mother_name_required';
  // }
  return errors;
};

interface FamilyBackgroundProps {
  route: { params?: { isEdit?: boolean } };
}

const FamilyBackground = ({ route }: FamilyBackgroundProps) => {
  const { isEdit = false } = route.params || {};

  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();

  const { register_data, updateRegisterData } = authStore();
  const { userData, updateUserData } = userStore();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = (values: Partial<FormValues>) => {
    if (values.has_siblings) {
      handleDetails(values);
    } else {
      const tempValues = {
        ...values,
        brother_count: '',
        sister_count: '',
      };
      handleDetails(tempValues);
    }
  };

  const handleDetails = (values: Partial<FormValues>) => {
    if (!isEdit) {
      updateRegisterData(values);
      navigation.navigate(screenConstant.MaternalDetails);
    } else {
      setIsLoading(true);

      Auth.updateUserProfile({
        ...userData,
        ...values,
        middle_name: values.father_name ? values.father_name.split(' ')[0] : userData.middle_name,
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
        middle_name: register_data.middle_name,
        father_name: register_data.father_name,
        mother_name: register_data.mother_name,
        has_siblings: register_data.has_siblings,
        brother_count: register_data.brother_count,
        sister_count: register_data.sister_count,
        native_place: register_data.native_place,
        sub_district: register_data.sub_district,
      };
    }

    return {
      father_name: userData.father_name,
      mother_name: userData.mother_name,
      has_siblings: userData.has_siblings,
      brother_count: userData.brother_count,
      sister_count: userData.sister_count,
      native_place: userData.native_place,
      sub_district: userData.sub_district,
    };
  }, [register_data, userData, isEdit]);

  return (
    <Wrapper backgroundColor={currentTheme.colors.background} justify={'flex-start'}>
      <MultiStepForm
        data={{
          title: 'familyBackground.title',
          screenIcon: 'family-details',
          fields: [
            {
              name: 'father_name',
              label: 'familyBackground.fields.father_name',
              type: 'textInput',
            },
            {
              name: 'mother_name',
              label: 'familyBackground.fields.mother_name',
              type: 'textInput',
            },
            {
              name: 'has_siblings',
              label: 'familyBackground.fields.has_siblings',
              type: 'checkbox',
            },
            {
              name: 'brother_count',
              label: 'familyBackground.fields.brother_count',
              type: 'textInput',
              conditional: 'has_siblings',
              maxLength: 2,
              keyboardType: 'number-pad',
            },
            {
              name: 'sister_count',
              label: 'familyBackground.fields.sister_count',
              type: 'textInput',
              conditional: 'has_siblings',
              maxLength: 2,
              keyboardType: 'number-pad',
            },
            {
              name: 'native_place',
              label: 'familyBackground.fields.native_place',
              type: 'textInput',
            },
            {
              name: 'sub_district',
              label: 'familyBackground.fields.sub_district',
              type: 'textInput',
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

export default FamilyBackground;
