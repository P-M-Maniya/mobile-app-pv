import { instance } from '$api//axios.ts';
import {
  UpdateFavouritesProps,
  UpdateInterestedProps,
  useAndListQuery,
} from '$api//dashboard/models.tsx';

const DashBoard = {
  async getUserAndList(gender_code: number, data?: useAndListQuery, isFilter = false) {
    const params = new URLSearchParams();

    if (data?.user_code) {
      params.append('user_code', data.user_code.toString());
    }

    if (gender_code) {
      params.append('gender_code', gender_code.toString());
    }

    if (isFilter) {
      params.append('is_filter', isFilter.toString());
    }

    if (
      Array.isArray(data?.age) &&
      data.age.length > 0 &&
      !(data.age.length === 2 && data.age[0] === 18 && data.age[1] === 80)
    ) {
      params.append('age', data.age.toString());
    }

    if (data?.marital_status_code) {
      params.append('marital_status_code', data.marital_status_code.toString());
    }

    if (data?.religion_code) {
      params.append('religion_code', data.religion_code.toString());
    }

    if (data?.cast_code) {
      params.append('cast_code', data.cast_code.toString());
    }

    if (data?.mother_tongue_code) {
      params.append('mother_tongue_code', data.mother_tongue_code.toString());
    }

    if (data?.dosh) {
      params.append('dosh', data.dosh.toString());
    }

    if (Array.isArray(data?.height_code) && data.height_code.some(code => code.toString() !== '')) {
      params.append(
        'height_code',
        data.height_code[1] !== '' ? data.height_code.toString() : data.height_code[0].toString(),
      );
    }

    if (
      data?.weight_code &&
      Array.isArray(data?.weight_value) &&
      data.weight_value.length > 0 &&
      !(
        data.weight_value.length === 2 &&
        data.weight_value[0] === 35 &&
        data.weight_value[1] === 150
      )
    ) {
      params.append('weight_code', data.weight_code.toString());
    }

    if (data?.disability) {
      params.append('disability', data.disability.toString());
    }

    if (data?.family_type_code) {
      params.append('family_type_code', data.family_type_code.toString());
    }

    if (data?.annual_income) {
      params.append('annual_income', data.annual_income.split('-').toString());
    }

    if (data?.employment_sector_code) {
      params.append('employment_sector_code', data.employment_sector_code.toString());
    }

    if (data?.highest_education_code) {
      params.append('highest_education_code', data.highest_education_code.toString());
    }

    if (data?.additional_degree_code) {
      params.append('additional_degree_code', data.additional_degree_code.toString());
    }

    if (data?.in_srk) {
      params.append('in_srk', data.in_srk.toString());
    }

    if (data?.city) {
      params.append('city', data.city.toString());
    }

    if (data?.state) {
      params.append('state', data.state.toString());
    }

    if (Array.isArray(data?.user_hobby) && data.user_hobby.length > 0) {
      params.append('hobby_code', data.user_hobby.toString());
    }

    const url = params.toString() ? `/pvDashboard/users/list?${params}` : '/pvDashboard/users/list';

    return instance.get(url);
  },

  async updateFavourites(body: UpdateFavouritesProps) {
    return await instance.post(`/pvDashboard/favourite/upsert`, body);
  },

  async getFavouritesList() {
    return await instance.get(`/pvDashboard/favourite/View`);
  },

  async updateInterested(body: UpdateInterestedProps) {
    return await instance.post(`/pvDashboard/send/interested/request`, body);
  },

  async getInterestedList(is_interested_in_you?: boolean) {
    const params = new URLSearchParams();
    params.append('is_interested_in_you', String(is_interested_in_you));
    return await instance.get(`/pvDashboard/Interested/View?${params}`);
  },

  async getUserDetails(user_code: number) {
    return await instance.get(`/pvDashboard/getUserProfile?user_code=${user_code}`);
  },
};
export default DashBoard;
