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
  // if (!values.religion_code) {
  //   errors.religion_code = 'religionDetails.validation.religion_code_required';
  // }
  // if (!values.cast_code) {
  //   errors.cast_code = 'religionDetails.validation.cast_code_required';
  // }
  // if (!values.mother_tongue_code) {
  //   errors.mother_tongue_code = 'religionDetails.validation.mother_tongue_code_required';
  // }
  return errors;
};

interface ReligionDetailsProps {
  route: { params?: { isEdit?: boolean } };
}

const ReligionDetails = ({ route }: ReligionDetailsProps) => {
  const { isEdit = false } = route.params || {};

  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();

  const { religionMasterData, castMasterData, motherTongueMasterData } = masterStore();
  const { register_data, updateRegisterData } = authStore();
  const { userData, updateUserData } = userStore();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = (values: Partial<FormValues>) => {
    if (!isEdit) {
      updateRegisterData(values);
      navigation.navigate(screenConstant.PersonalDetails);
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
        religion_code: register_data.religion_code,
        cast_code: register_data.cast_code,
        gothram: register_data.gothram,
        mother_tongue_code: register_data.mother_tongue_code,
        dosh: register_data.dosh,
      };
    }

    return {
      religion_code: userData.religion_code,
      cast_code: userData.cast_code,
      gothram: userData.gothram,
      mother_tongue_code: userData.mother_tongue_code,
      dosh: userData.dosh,
    };
  }, [register_data, userData, isEdit]);

  return (
    <Wrapper backgroundColor={currentTheme.colors.background} justify={'flex-start'}>
      <MultiStepForm
        data={{
          title: 'religionDetails.title',
          screenIcon: 'religious-details-1',
          fields: [
            {
              name: 'religion_code',
              label: 'religionDetails.fields.religion_code',
              type: 'dropDown',
              selectionLimit: 1,
              searchable: true,
              data: dropDownValues(religionMasterData, 'religion_name', 'religion_code'),
            },
            {
              name: 'cast_code',
              label: 'religionDetails.fields.cast_code',
              type: 'dropDown',
              selectionLimit: 1,
              searchable: true,
              data: dropDownValues(castMasterData, 'cast_name', 'cast_code'),
            },
            {
              name: 'gothram',
              label: 'religionDetails.fields.gothram',
              type: 'textInput',
            },
            {
              name: 'mother_tongue_code',
              label: 'religionDetails.fields.mother_tongue_code',
              type: 'dropDown',
              selectionLimit: 1,
              searchable: true,
              data: dropDownValues(
                motherTongueMasterData,
                'mother_tongue_name',
                'mother_tongue_code',
              ),
            },
            {
              name: 'dosh',
              label: 'religionDetails.fields.dosh',
              type: 'checkbox',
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

export default ReligionDetails;
