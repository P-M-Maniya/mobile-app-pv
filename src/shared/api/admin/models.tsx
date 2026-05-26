import { Image } from 'react-native-image-crop-picker';

import { DocumentProfile, UserData } from '$api//auth/models.tsx';

export interface InquiryUserData
  extends Omit<
    UserData,
    | 'user_password'
    | 'user_device_code'
    | 'gov_document_type_code'
    | 'gov_document_number'
    | 'gov_document_type_name'
    | 'gov_document'
    | 'brother_count'
    | 'sister_count'
    | 'sub_district'
    | 'reference_name'
    | 'reference_phone_number'
    | 'document_profile'
    | 'other_media'
    | 'about_self'
    | 'is_favourite'
    | 'user_category_code'
    | 'user_category_name'
  > {
  request_status: string;
  created_at: string;
  updated_at: string;
  sender_user_code: number;
  sender_full_name: string;
  user_document_profile: DocumentProfile[];
  sender_document_profile: DocumentProfile[];
}

export type BroadcastProps = {
  broadcast_code: null;
  broadcast_title: string;
  broadcast_description: string;
  broadcast_expire_date: string;
};

export interface BroadcastData {
  admin_name: string;
  broadcast_code: number;
  broadcast_description: string;
  broadcast_expire_date: string;
  broadcast_title: string;
  broadcast_media: BroadcastDocument[];
  created_by: number;
  is_running: number;
  modified_by: null;
  user_code: number;
}

export interface BroadcastDocument {
  media_code: number;
  document_type: string;
  file_url: string;
  file_type: string;
}

export interface BroadcastMediaUploadBody {
  broadcast_code: number;
  broadcast_document?: Image[];
}

export interface GenerateTokenHCISBody {
  app_key: string;
}
