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

const validate = (values: Partial<FormValues>) => {
  const errors: Partial<FormValues> = {};

  // if (!values.occupation) {
  //   errors.occupation = 'professionalDetails.validation.occupation_required';
  // }

  // if (!values.annual_income) {
  //   errors.annual_income = 'professionalDetails.validation.annual_income_required';
  // }

  // if (!values.employment_sector_code) {
  //   errors.employment_sector_code = 'professionalDetails.validation.employment_sector_required';
  // }

  if (values.in_srk && !values.hcis_code) {
    errors.hcis_code = 'professionalDetails.validation.hcis_code_required';
  }

  return errors;
};

interface ProfessionalDetailsProps {
  route: { params?: { isEdit?: boolean } };
}

const ProfessionalDetails = ({ route }: ProfessionalDetailsProps) => {
  const { isEdit = false } = route.params || {};

  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();

  const { highestEducationMasterData, employmentSectorMasterData } = masterStore();
  const { register_data, updateRegisterData } = authStore();
  const { userData, updateUserData } = userStore();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = (values: Partial<FormValues>) => {
    if (values.in_srk) {
      setIsLoading(true);

      Auth.getExitsEmployee(Number(values.hcis_code))
        .then(response => {
          if (
            response.data.first_name.toLowerCase() !== register_data.first_name.toLowerCase() ||
            response.data.middle_name.toLowerCase() !== register_data.middle_name.toLowerCase() ||
            response.data.last_name.toLowerCase() !== register_data.last_name.toLowerCase()
          ) {
            showToast('error', t('toastMsg.nameDoesNotMatch'));
          } else {
            handleDetails(values);
          }
          setIsLoading(false);
        })
        .catch(error => {
          if (error?.status === 401) {
            showToast('error', t('toastMsg.somethingWentwrong'), t('toastMsg.hcisTokenExprire'));
          } else {
            showToast('error', error.data.message);
          }
          setIsLoading(false);
        });
    } else {
      const tempValues = {
        ...values,
        hcis_code: '',
      };
      handleDetails(tempValues);
    }
  };

  const handleDetails = (values: Partial<FormValues>) => {
    if (!isEdit) {
      updateRegisterData(values);
      navigation.navigate(screenConstant.OtherDetails);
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
        highest_education_code: register_data.highest_education_code,
        additional_degree_code: register_data.additional_degree_code,
        employment_sector_code: register_data.employment_sector_code,
        occupation: register_data.occupation,
        in_srk: register_data.in_srk,
        hcis_code: register_data.hcis_code,
        annual_income: register_data.annual_income,
        work_location: register_data.work_location,
        work_state: register_data.work_state,
        work_city: register_data.work_city,
      };
    }

    return {
      highest_education_code: userData.highest_education_code,
      additional_degree_code: userData.additional_degree_code,
      employment_sector_code: userData.employment_sector_code,
      occupation: userData.occupation,
      in_srk: userData.in_srk,
      hcis_code: userData.hcis_code,
      annual_income: userData.annual_income?.toString(),
      work_location: userData.work_location,
      work_state: userData.work_state,
      work_city: userData.work_city,
    };
  }, [register_data, userData, isEdit]);

  return (
    <Wrapper backgroundColor={currentTheme.colors.background} justify={'flex-start'}>
      <MultiStepForm
        data={{
          title: 'professionalDetails.title',
          screenIcon: 'professional-details',
          fields: [
            // {
            //   name: 'occupation',
            //   label: 'professionalDetails.fields.occupation',
            //   type: 'textInput',
            // },
            {
              name: 'annual_income',
              label: 'professionalDetails.fields.annual_income',
              type: 'textInput',
              keyboardType: 'number-pad',
            },
            {
              name: 'employment_sector_code',
              label: 'professionalDetails.fields.employment_sector_code',
              type: 'dropDown',
              selectionLimit: 1,
              data: dropDownValues(
                employmentSectorMasterData,
                'employment_sector_name',
                'employment_sector_code',
              ),
            },
            {
              name: 'highest_education_code',
              label: 'professionalDetails.fields.highest_education_code',
              type: 'dropDown',
              selectionLimit: 1,
              searchable: true,
              data: dropDownValues(
                highestEducationMasterData,
                'highest_education_name',
                'highest_education_code',
              ),
            },
            {
              name: 'additional_degree_code',
              label: 'professionalDetails.fields.additional_degree_code',
              type: 'dropDown',
              selectionLimit: 1,
              searchable: true,
              data: dropDownValues(
                highestEducationMasterData,
                'highest_education_name',
                'highest_education_code',
              ),
            },
            {
              name: 'in_srk',
              label: 'professionalDetails.fields.in_srk',
              type: 'checkbox',
            },
            {
              name: 'hcis_code',
              label: 'professionalDetails.fields.hcis_code',
              type: 'textInput',
              conditional: 'in_srk',
            },
            {
              name: 'work_location',
              label: 'professionalDetails.fields.work_location',
              type: 'textInput',
            },
            {
              name: 'work_city',
              label: 'professionalDetails.fields.work_city',
              type: 'textInput',
            },
            {
              name: 'work_state',
              label: 'professionalDetails.fields.work_state',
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

export default ProfessionalDetails;
