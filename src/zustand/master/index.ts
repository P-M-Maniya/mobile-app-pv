import { create } from 'zustand';

import { Master } from '$api//master';

import { MasterState } from './type';

export const masterStore = create<MasterState>(set => ({
  castMasterData: [],
  applicationMasterData: [],
  userCategoryMasterData: [],
  employmentSectorMasterData: [],
  familyTypeMasterData: [],
  financialClassMasterData: [],
  hobbyMasterData: [],
  maritalStatusMasterData: [],
  motherTongueMasterData: [],
  religionMasterData: [],
  heightMasterData: [],
  weightMasterData: [],
  highestEducationMasterData: [],
  govDocumentMasterData: [],
  genderMasterData: [],

  getCastMasterData: async () => {
    try {
      const response = await Master.getMasterData('CAST');
      set({ castMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },

  getApplicationMasterData: async () => {
    try {
      const response = await Master.getMasterData('APPLICATION');
      set({ applicationMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },

  getUserCategoryMasterData: async () => {
    try {
      const response = await Master.getMasterData('USER_CATEGORY');
      set({ userCategoryMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },

  getEmploymentMasterData: async () => {
    try {
      const response = await Master.getMasterData('EMPLOYMENT_SECTOR');
      set({ employmentSectorMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },

  getFamilyTypeMasterData: async () => {
    try {
      const response = await Master.getMasterData('FAMILY_TYPE');
      set({ familyTypeMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },

  getFinancialClassMasterData: async () => {
    try {
      const response = await Master.getMasterData('FINANCIAL_CLASS');
      set({ financialClassMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },

  getHobbyMasterData: async () => {
    try {
      const response = await Master.getMasterData('HOBBY');
      set({ hobbyMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },

  getMaritalStatusMasterData: async () => {
    try {
      const response = await Master.getMasterData('MARITAL_STATUS');
      set({ maritalStatusMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },

  getMotherTongueMasterData: async () => {
    try {
      const response = await Master.getMasterData('MOTHER_TONGUE');
      set({ motherTongueMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },

  getReligionMasterData: async () => {
    try {
      const response = await Master.getMasterData('RELIGION');
      set({ religionMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },

  getHeightMasterData: async () => {
    try {
      const response = await Master.getMasterData('HEIGHT');

      set({ heightMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },

  getWeightMasterData: async () => {
    try {
      const response = await Master.getMasterData('WEIGHT');

      set({ weightMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },

  getHighestEducationMasterData: async () => {
    try {
      const response = await Master.getMasterData('HIGHEST_EDUCATION');

      set({ highestEducationMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },

  getGovDocumentMasterData: async () => {
    try {
      const response = await Master.getMasterData('DOCUMENT');

      set({ govDocumentMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },

  getGenderMasterData: async () => {
    try {
      const response = await Master.getMasterData('GENDER');

      set({ genderMasterData: response.data });
      return response;
    } catch (e) {
      return await Promise.reject(e);
    }
  },
}));
