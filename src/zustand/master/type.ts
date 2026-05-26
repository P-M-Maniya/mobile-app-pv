import { AxiosResponse } from 'axios';

import {
  ApplicationMasterData,
  CastMasterData,
  EmploymentSectorMasterData,
  FamilyTypeMasterData,
  FinancialClassMasterData,
  UserCategoryMasterData,
  HobbyMasterData,
  MaritalStatusMasterData,
  MotherTongueMasterData,
  ReligionMasterData,
  HeightMasterData,
  WeightMasterData,
  HighestEducationMasterData,
  GovDocumentMasterData,
  GenderMasterData,
} from '$api//master/models';

export type MasterState = {
  applicationMasterData: ApplicationMasterData[];
  userCategoryMasterData: UserCategoryMasterData[];
  castMasterData: CastMasterData[];
  employmentSectorMasterData: EmploymentSectorMasterData[];
  familyTypeMasterData: FamilyTypeMasterData[];
  financialClassMasterData: FinancialClassMasterData[];
  hobbyMasterData: HobbyMasterData[];
  maritalStatusMasterData: MaritalStatusMasterData[];
  motherTongueMasterData: MotherTongueMasterData[];
  religionMasterData: ReligionMasterData[];
  heightMasterData: HeightMasterData[];
  weightMasterData: WeightMasterData[];
  highestEducationMasterData: HighestEducationMasterData[];
  govDocumentMasterData: GovDocumentMasterData[];
  genderMasterData: GenderMasterData[];

  getApplicationMasterData: () => Promise<AxiosResponse<ApplicationMasterData>>;
  getUserCategoryMasterData: () => Promise<AxiosResponse<UserCategoryMasterData>>;
  getCastMasterData: () => Promise<AxiosResponse<CastMasterData>>;
  getEmploymentMasterData: () => Promise<AxiosResponse<EmploymentSectorMasterData>>;
  getFamilyTypeMasterData: () => Promise<AxiosResponse<FamilyTypeMasterData>>;
  getFinancialClassMasterData: () => Promise<AxiosResponse<FinancialClassMasterData>>;
  getHobbyMasterData: () => Promise<AxiosResponse<HobbyMasterData>>;
  getMaritalStatusMasterData: () => Promise<AxiosResponse<MaritalStatusMasterData>>;
  getMotherTongueMasterData: () => Promise<AxiosResponse<MotherTongueMasterData>>;
  getReligionMasterData: () => Promise<AxiosResponse<ReligionMasterData>>;
  getHeightMasterData: () => Promise<AxiosResponse<HeightMasterData>>;
  getWeightMasterData: () => Promise<AxiosResponse<WeightMasterData>>;
  getHighestEducationMasterData: () => Promise<AxiosResponse<HighestEducationMasterData>>;
  getGovDocumentMasterData: () => Promise<AxiosResponse<GovDocumentMasterData>>;
  getGenderMasterData: () => Promise<AxiosResponse<GenderMasterData>>;
};
