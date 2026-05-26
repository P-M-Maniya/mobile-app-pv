export interface useAndListQuery {
  user_code?: number;
  age?: number[];
  marital_status_code?: string;
  religion_code?: string;
  cast_code?: string;
  mother_tongue_code?: string;
  dosh?: boolean;
  height_code?: string[];
  weight_code?: string[];
  weight_value?: number[];
  disability?: boolean;
  financial_class_code?: string;
  family_type_code?: string;
  annual_income?: string;
  employment_sector_code?: string;
  highest_education_code?: string;
  additional_degree_code?: string;
  in_srk?: boolean;
  user_hobby?: string[];
  city?: string;
  state?: string;
}

export interface UpdateFavouritesProps {
  wishlist_user_code: number;
  is_favourite: boolean;
}
export interface UpdateInterestedProps {
  receiver_user_code: number;
  sender_user_code?: number;
  action: 'Pending' | 'Rejected' | 'Accepted';
}
