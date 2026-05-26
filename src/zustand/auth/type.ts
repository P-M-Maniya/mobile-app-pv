import { Image } from 'react-native-image-crop-picker';

import { AppsCodeData } from '$api//auth/models.tsx';
import { FormValues } from '$components/multiStepAuthForm/utils.ts';

export type RegisterUserData = {
  first_name: string;
  middle_name: string;
  last_name: string;
  phone_number: number | string;
  user_password: string;
  user_password_confirm: string;

  gov_document_type_code: number | string;
  gov_document_number: string;
  gov_document: Image[];

  birth_date: string;
  birth_time: string;
  birth_place: string;
  age: string;
  gender_code: string;
  marital_status_code: string;

  religion_code: string;
  cast_code: string;
  gothram: string;
  mother_tongue_code: string;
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
  brother_count: string;
  sister_count: string;
  native_place: string;
  sub_district: string;

  maternal_name: string;
  maternal_place: string;

  highest_education_code: string | number | null;
  additional_degree_code: string | number | null;
  employment_sector_code: string;
  occupation: string;
  in_srk: boolean;
  hcis_code: string;
  annual_income: string;
  work_location: string;
  work_state: string;
  work_city: string;

  user_hobby: number[];
  about_self: string;
  reference_name: string;
  reference_phone_number: string | number;

  document_profile: Image[];
  other_media: Image[];
};

export type AuthState = {
  appsKey: AppsCodeData[];

  getAppsKey: (data: AppsCodeData[]) => void;

  register_data: RegisterUserData;

  updateRegisterData: (fields: Omit<Partial<FormValues>, 'confirmPassword'>) => void;
};
