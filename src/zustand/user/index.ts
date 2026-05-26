import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { UserData } from '$api//auth/models';

import { storageKey } from '../../shared/app-helper';

import { UserState } from './type';

const initialUserData: UserData = {
  user_code: 0,
  first_name: '',
  middle_name: '',
  last_name: '',
  user_full_name: '',
  phone_number: 0,
  user_password: '',
  user_device_code: 0,
  gov_document_type_code: '',
  gov_document_number: '',
  gov_document_type_name: '',
  gov_document: [],
  birth_date: '',
  birth_place: '',
  birth_time: '',
  age: 0,
  gender_code: 0,
  gender_name: '',
  religion_code: 0,
  religion_name: '',
  cast_code: 0,
  cast_name: '',
  gothram: '',
  mother_tongue_code: 0,
  mother_tongue_name: '',
  dosh: false,
  marital_status_code: 0,
  marital_status_name: '',
  maternal_name: '',
  height_code: 0,
  height_ft: '',
  weight_code: 0,
  weight_kg: 0,
  financial_class_code: 0,
  financial_class_name: '',
  family_type_code: 0,
  family_type_name: '',
  disability: false,
  address: '',
  pin_code: '',
  state: '',
  city: '',
  father_name: '',
  mother_name: '',
  has_siblings: false,
  brother_count: 0,
  sister_count: 0,
  native_place: '',
  sub_district: '',
  maternal_place: '',
  highest_education_code: 0,
  highest_education_name: '',
  additional_degree_code: 0,
  additional_education_name: '',
  employment_sector_code: 0,
  employment_sector_name: '',
  occupation: '',
  in_srk: false,
  hcis_code: '',
  annual_income: '',
  work_location: '',
  work_state: '',
  work_city: '',
  reference_name: '',
  reference_phone_number: 0,
  user_hobby: [],
  about_self: '',
  document_profile: [],
  other_media: [],
};

export const userStore = create<UserState>()(
  persist(
    set => ({
      userData: initialUserData,

      updateUserData: async (data: UserData) => {
        set(state => {
          return { userData: { ...state.userData, ...data } };
        });
      },
    }),
    {
      name: storageKey.userData,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => {
        return { userData: state.userData };
      },
    },
  ),
);
