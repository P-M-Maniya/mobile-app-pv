import { FormField } from '$components/multiStepAuthForm/utils.ts';
import { masterStore } from '$zustand/master';

import { dropDownValues } from '../../../shared/app-helper';

export const BASE_FIELDS: FormField[] = [
  {
    name: 'first_name',
    label: 'generalInformation.fields.first_name',
    type: 'textInput',
    required: true,
  },
  {
    name: 'last_name',
    label: 'generalInformation.fields.last_name',
    type: 'textInput',
    required: true,
  },
  {
    name: 'gender_code',
    label: 'basicDetails.fields.gender_code',
    type: 'dropDown',
    selectionLimit: 1,
    data: dropDownValues(masterStore.getState().genderMasterData, 'gender_name', 'gender_code'),
    required: true,
  },
];

const ADDITIONAL_FIELDS: FormField[] = [
  {
    name: 'first_name',
    label: 'generalInformation.fields.first_name',
    type: 'textInput',
    required: true,
  },
  {
    name: 'middle_name',
    label: 'generalInformation.fields.middle_name',
    type: 'textInput',
  },
  {
    name: 'last_name',
    label: 'generalInformation.fields.last_name',
    type: 'textInput',
    required: true,
  },
];

export const FORM_FIELDS: FormField[] = [
  ...ADDITIONAL_FIELDS,
  {
    name: 'gender_code',
    label: 'basicDetails.fields.gender_code',
    type: 'dropDown',
    selectionLimit: 1,
    data: dropDownValues(masterStore.getState().genderMasterData, 'gender_name', 'gender_code'),
    required: true,
  },
  {
    name: 'phone_number',
    label: 'generalInformation.fields.phone_number',
    type: 'textInput',
    keyboardType: 'number-pad',
    maxLength: 10,
    required: true,
  },
  {
    name: 'user_password',
    label: 'generalInformation.fields.user_password',
    type: 'textInput',
    isPassword: true,
    required: true,
  },
  {
    name: 'user_password_confirm',
    label: 'generalInformation.fields.user_password_confirm',
    type: 'textInput',
    isPassword: true,
    required: true,
    subType: 'confirm_password',
  },
];

export interface GeneralInformationProps {
  route: { params?: { isEdit?: boolean } };
}
