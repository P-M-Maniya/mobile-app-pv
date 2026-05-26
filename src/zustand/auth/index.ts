import { create } from 'zustand';

import { AppsCodeData } from '$api//auth/models';

import { AuthState } from './type';

export const authStore = create<AuthState>(set => ({
  appsKey: [],

  getAppsKey: async (data: AppsCodeData[]) => {
    set({ appsKey: data });
  },

  register_data: {
    first_name: '',
    middle_name: '',
    last_name: '',
    phone_number: '',
    user_password: '',
    user_password_confirm: '',

    gov_document_type_code: '',
    gov_document_number: '',
    gov_document: [],

    birth_date: '',
    birth_time: '',
    birth_place: '',
    age: '',
    gender_code: '',
    marital_status_code: '',

    religion_code: '',
    cast_code: '',
    gothram: '',
    mother_tongue_code: '',
    dosh: false,

    height_code: '',
    weight_code: '',
    financial_class_code: '',
    family_type_code: '',
    disability: false,
    address: '',
    pin_code: '',
    state: '',
    city: '',

    father_name: '',
    mother_name: '',
    has_siblings: false,
    brother_count: '',
    sister_count: '',
    native_place: '',
    sub_district: '',

    maternal_name: '',
    maternal_place: '',

    highest_education_code: null,
    additional_degree_code: null,
    employment_sector_code: '',
    occupation: '',
    in_srk: false,
    hcis_code: '',
    annual_income: '',
    work_location: '',
    work_state: '',
    work_city: '',

    user_hobby: [],
    about_self: '',
    reference_name: '',
    reference_phone_number: '',

    document_profile: [],
    other_media: [],
  },

  updateRegisterData: fields => {
    set(state => ({
      register_data: { ...state.register_data, ...fields },
    }));
  },
}));
