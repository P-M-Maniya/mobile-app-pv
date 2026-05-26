import { useNavigation } from '@react-navigation/native';

import MultiStepForm from '$components/multiStepAuthForm';
import { FormValues } from '$components/multiStepAuthForm/utils.ts';
import Wrapper from '$components/wrapper';
import { authStore } from '$zustand/auth';
import { masterStore } from '$zustand/master';

import { screenConstant } from '../../../navigation/utils.ts';
import { dropDownValues } from '../../../shared/app-helper';
import { useTheme } from '../../../shared/provider';

const validate = (values: Partial<FormValues>) => {
  const errors: Partial<FormValues> = {};

  if (!values.gov_document_type_code) {
    errors.gov_document_type_code = 'idVerification.validation.govDocumentType_required';
  }

  if (!values.gov_document_number) {
    errors.gov_document_number = 'idVerification.validation.documentNumber_required';
  }

  // if (!values.gov_document) {
  //   errors.gov_document = 'idVerification.validation.documentUpload_required';
  // }

  return errors;
};

const IDVerificationScreen = () => {
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();

  const { govDocumentMasterData } = masterStore();
  const {
    register_data: { gov_document_type_code, gov_document_number, gov_document },
    updateRegisterData,
  } = authStore();

  const handleSubmit = (values: Partial<FormValues>) => {
    updateRegisterData(values);
    navigation.navigate(screenConstant.BasicDetails);
  };

  return (
    <Wrapper backgroundColor={currentTheme.colors.background} justify={'flex-start'}>
      <MultiStepForm
        data={{
          title: 'idVerification.title',
          screenIcon: 'id-verification-1',
          fields: [
            {
              name: 'gov_document_type_code',
              label: 'idVerification.fields.govDocumentType',
              type: 'dropDown',
              selectionLimit: 1,
              required: true,
              data: dropDownValues(
                govDocumentMasterData,
                'gov_document_type_name',
                'gov_document_type_code',
              ),
            },
            {
              name: 'gov_document_number',
              label: 'idVerification.fields.documentNumber',
              type: 'textInput',
              required: true,
            },
            {
              name: 'gov_document',
              label: 'idVerification.fields.documentUpload',
              description: 'idVerification.fields.documentUpload_description',
              type: 'attachment',
              imageAspectRatio: { height: 1000, width: 1600 },
            },
          ],
        }}
        initialValues={{
          gov_document_type_code,
          gov_document_number,
          gov_document,
        }}
        validate={validate}
        onSubmit={handleSubmit}
      />
    </Wrapper>
  );
};

export default IDVerificationScreen;
