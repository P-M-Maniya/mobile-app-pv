import { Image } from 'react-native-image-crop-picker';

export type LoginProps = {
  phone_number: number;
  user_password: string;
  device_details: DeviceDetails;
};

export interface DeviceDetails {
  name: string;
  device_unique_id: string | null;
  device_type: string;
  device_model: string;
  device_os_version: string;
}

export type AppsKeyProps = {
  apps_key: string;
};

export interface SendOtpProps {
  phone_number: number;
  is_otp_verify: number;
  is_forgot: boolean;
  apps_code: number;
}

export interface OtpVerifyProps {
  phone_number: number;
  is_otp_verify: number;
  is_forgot: boolean;
  otp: number;
  apps_code: number;
}

export interface ForgotPasswordProps {
  phone_number: number;
  user_password: string;
  apps_code: number;
}

export interface ResetPasswordProps {
  phone_number: number;
  old_password: string;
  new_password: string;
  apps_code: number;
}

export interface LogOutProps {
  user_code: number;
  user_device_code: number;
}

export interface AppsCodeData {
  apps_code: number;
}

export interface deviceDetailProp {
  name: string;
  model: string;
  device_type: string;
  version: string;
  country: string;
  device_unique_id: string | null;
}

export interface UserData {
  user_code: number;
  first_name: string;
  middle_name: string;
  last_name: string;
  user_full_name: string;
  phone_number: number;
  user_password: string;
  user_device_code: number;
  gov_document_type_code: number | string;
  gov_document_number: string;
  gov_document_type_name: string;
  gov_document: GOVDocument[];
  birth_date: string;
  birth_place: string;
  birth_time: string;
  age: number;
  gender_code: number;
  gender_name: string;
  religion_code: number;
  religion_name: string;
  cast_code: number;
  cast_name: string;
  gothram: string;
  mother_tongue_code: number;
  mother_tongue_name: string;
  dosh: boolean;
  marital_status_code: number;
  marital_status_name: string;
  maternal_name: string;
  height_code: number;
  height_ft: string;
  weight_code: number;
  weight_kg: number;
  financial_class_code: number;
  financial_class_name: string;
  family_type_code: number;
  family_type_name: string;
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
  maternal_place: string;
  highest_education_code: number;
  highest_education_name: string;
  additional_degree_code: number;
  additional_education_name: string;
  employment_sector_code: number;
  employment_sector_name: string;
  occupation: string;
  in_srk: boolean;
  hcis_code: string;
  annual_income: number | string;
  work_location: string;
  work_state: string;
  work_city: string;
  reference_name: string;
  reference_phone_number: number;
  user_hobby: UserHobby[];
  document_profile: DocumentProfile[];
  other_media: OtherMedia[];
  about_self: string;
  is_favourite?: boolean;
  user_category_code?: number;
  user_category_name?: string;
}

export interface UserHobby {
  user_hobby_mapping_code: number;
  hobby_code: number;
  hobby_name: string;
}

export interface GOVDocument {
  media_code: number;
  document_type: string;
  file_url: string;
  file_type: string;
}

export interface DocumentProfile {
  media_code: number;
  document_type: string;
  file_url: string;
  file_type: string;
}

export interface OtherMedia {
  media_code: number;
  document_type: string;
  file_url: string;
  file_type: string;
}

export type PinCode = {
  country: string;
  state: string;
  city: string;
};

export type ExitsEmployee = {
  first_name: string;
  last_name: string;
  middle_name: string;
};

export interface RegisterBody {
  first_name: string;
  middle_name?: string;
  last_name: string;
  phone_number: number | string;
  user_password: string;
  user_password_confirm: string;

  gov_document_type_code: number | string;
  gov_document_number: string;
  gov_document?: Image[];

  birth_date: string;
  birth_time?: string;
  birth_place: string;
  age?: string;
  gender_code: string;
  marital_status_code?: string;

  religion_code?: string;
  cast_code?: string;
  gothram?: string;
  mother_tongue_code?: string;
  dosh?: boolean;

  height_code?: number | string;
  weight_code?: number | string;
  financial_class_code?: number | string;
  family_type_code?: number | string;
  disability?: boolean;
  address?: string;
  pin_code?: string;
  state?: string;
  city?: string;

  father_name?: string;
  mother_name?: string;
  has_siblings?: boolean;
  brother_count?: string;
  sister_count?: string;
  native_place?: string;
  sub_district?: string;

  maternal_name?: string;
  maternal_place?: string;

  highest_education_code?: string | number | null;
  additional_degree_code?: string | number | null;
  employment_sector_code?: string;
  occupation?: string;
  in_srk?: boolean;
  hcis_code?: string;
  annual_income?: string;
  work_location?: string;
  work_state?: string;
  work_city?: string;

  user_hobby?: UserHobby[];
  about_self?: string;
  reference_name?: string;
  reference_phone_number?: string | number;

  document_profile: Image[];
  other_media?: Image[];

  user_code?: number | string;
  device_details: DeviceDetails[];
}

export interface MediaUploadBody {
  user_code: number;
  gov_document?: Image[];
  gov_document_type_name?: string;
  document_profile?: Image[];
  other_media?: Image[];
}
export interface MatchesFilterData {
  age: number[];
  marital_status_code: string;
  religion_code: string;
  cast_code: string;
  mother_tongue_code: string;
  dosh: boolean;
  height_code: string[];
  weight_value: number[];
  weight_code: string[];
  disability: boolean;
  financial_class_code: string;
  family_type_code: string;
  annual_income: string;
  employment_sector_code: string;
  highest_education_code: string;
  additional_degree_code: string;
  in_srk: boolean;
  user_hobby: string[];
  city: string;
  state: string;
}

export interface UserHobby {
  hobby_code: number;
}
