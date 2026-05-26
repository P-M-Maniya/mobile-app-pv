export interface ApplicationMasterData {
  apps_code: number;
  apps_key: string;
  apps_name: string;
  is_active: boolean;
  is_deleted: boolean;
  is_display: boolean;
}

export interface UserCategoryMasterData {
  is_active: boolean;
  user_category_code: number;
  user_category_key: string;
  user_category_name: string;
}

export interface CastMasterData {
  cast_code: number;
  cast_key: string;
  cast_name: string;
  is_active: boolean;
}

export interface EmploymentSectorMasterData {
  employment_sector_code: number;
  employment_sector_key: string;
  employment_sector_name: string;
  is_active: boolean;
}

export interface FamilyTypeMasterData {
  family_type_code: number;
  family_type_key: string;
  family_type_name: string;
  is_active: boolean;
}

export interface FinancialClassMasterData {
  financial_class_code: number;
  financial_class_key: string;
  financial_class_name: string;
  is_active: boolean;
}

export interface HobbyMasterData {
  hobby_code: number;
  hobby_key: string;
  hobby_name: string;
  is_active: boolean;
}

export interface MaritalStatusMasterData {
  marital_status_code: number;
  marital_status_name: string;
  marital_status_key: string;
  is_active: boolean;
}

export interface MotherTongueMasterData {
  mother_tongue_code: number;
  mother_tongue_name: string;
  mother_tongue_key: string;
  is_active: boolean;
}

export interface ReligionMasterData {
  is_active: boolean;
  religion_code: number;
  religion_key: string;
  religion_name: string;
}

export interface HeightMasterData {
  height_code: number;
  height_ft: string;
  is_active: boolean;
}

export interface WeightMasterData {
  is_active: boolean;
  weight_code: number;
  weight_kg: number;
}

export interface HighestEducationMasterData {
  highest_education_code: number;
  highest_education_name: string;
  is_active: boolean;
}

export interface GovDocumentMasterData {
  gov_document_type_code: number;
  gov_document_type_name: string;
  is_active: boolean;
}

export interface GenderMasterData {
  gender_code: number;
  gender_name: string;
  is_active: boolean;
}
