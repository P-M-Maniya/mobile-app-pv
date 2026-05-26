import { KeyboardTypeOptions } from 'react-native/Libraries/Components/TextInput/TextInput';
import { DimensionValue } from 'react-native/Libraries/StyleSheet/StyleSheetTypes';
import { Image } from 'react-native-image-crop-picker';

interface DropdownItem {
  label: string;
  value: string | number;
}

export interface SubFieldValue {
  [key: string]: string;
}

export interface SubField {
  name: string;
  label: string;
  keyboardType?: KeyboardTypeOptions;
  maxLength?: number;
  width?: DimensionValue | undefined;
}

export interface FormField {
  name: keyof FormValues;
  label: string;
  type: 'textInput' | 'attachment' | 'dropDown' | 'checkbox' | 'subFields' | 'date';
  subType?: 'confirm_password';
  description?: string;
  disable?: boolean;
  keyboardType?: KeyboardTypeOptions | undefined;
  multiLine?: boolean;
  maxLength?: number;
  isPassword?: boolean;
  conditional?: keyof FormValues;
  data?: DropdownItem[];
  subFields?: SubField[];
  selectionLimit?: number;
  isProfile?: boolean;
  searchable?: boolean;
  imageAspectRatio?: {
    width: number;
    height: number;
  };
  required?: true;
}

export interface FormStep {
  title: string;
  screenIcon?: string;
  fields: FormField[];
}

export interface FormValues {
  first_name: string;
  middle_name: string;
  last_name: string;
  phone_number: number | string;
  user_password: string;
  user_password_confirm: string;
  gov_document_type_code: number | string;
  gov_document_number: string;
  gov_document: string | Image[];
  birth_date: string;
  birth_time: string;
  birth_place: string;
  age: string;
  gender_code: string | number;
  marital_status_code: string | number;
  religion_code: string | number;
  cast_code: string | number;
  gothram: string;
  mother_tongue_code: string | number;
  dosh: boolean;
  height_code: number | string;
  weight_code: number | string;
  financial_class_code: number | string;
  family_type_code: number | string;
  disability: boolean;
  address: string;
  pin_code: string;
  state: string;
  city: string;
  father_name: string;
  mother_name: string;
  has_siblings: boolean;
  brother_count: string | number;
  sister_count: string | number;
  native_place: string;
  sub_district: string;
  maternal_name: string;
  maternal_place: string;
  highest_education_code: string | number | null;
  additional_degree_code: string | number | null;
  employment_sector_code: string | number;
  occupation: string;
  in_srk: boolean;
  hcis_code: string;
  annual_income: string;
  work_location: string;
  work_state: string;
  work_city: string;
  user_hobby: number[];
  reference_name: string;
  reference_phone_number: string | number;
  about_self: string;
  document_profile: string | Image[];
  other_media: string | Image[];
  [key: string]: string | boolean | number | string[] | Image[] | number[] | SubFieldValue[] | null;
}
