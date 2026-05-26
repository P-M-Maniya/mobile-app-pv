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
  // if (!values.maternal_name) {
  //   errors.maternal_name = 'maternalDetails.validation.maternal_name_required';
  // }
  // if (!values.maternal_place) {
  //   errors.maternal_place = 'maternalDetails.validation.maternal_place_required';
  // }
  return errors;
};

interface MaternalDetailsProps {
  route: { params?: { isEdit?: boolean } };
}

const MaternalDetails = ({ route }: MaternalDetailsProps) => {
  const { isEdit = false } = route.params || {};

  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();

  const { register_data, updateRegisterData } = authStore();
  const { userData, updateUserData } = userStore();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = (values: Partial<FormValues>) => {
    if (!isEdit) {
      updateRegisterData(values);
      navigation.navigate(screenConstant.ProfessionalDetails);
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
        maternal_name: register_data.maternal_name,
        maternal_place: register_data.maternal_place,
      };
    }

    return {
      maternal_name: userData.maternal_name,
      maternal_place: userData.maternal_place,
    };
  }, [register_data, userData, isEdit]);

  return (
    <Wrapper backgroundColor={currentTheme.colors.background} justify={'flex-start'}>
      <MultiStepForm
        data={{
          title: 'maternalDetails.title',
          screenIcon: 'maternal-details1',
          fields: [
            {
              name: 'maternal_name',
              label: 'maternalDetails.fields.maternal_name',
              type: 'textInput',
            },
            {
              name: 'maternal_place',
              label: 'maternalDetails.fields.maternal_place',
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

export default MaternalDetails;
