import { AxiosResponse } from 'axios';
import { Image } from 'react-native-image-crop-picker';

import {
  AppsKeyProps,
  ForgotPasswordProps,
  LoginProps,
  LogOutProps,
  OtpVerifyProps,
  SendOtpProps,
  PinCode,
  RegisterBody,
  MediaUploadBody,
  UserHobby,
  UserData,
  ResetPasswordProps,
  ExitsEmployee,
} from '$api//auth/models.tsx';

import { convertToCodes, makeRNFile } from '../../app-helper';
import { getHeaders, instance } from '../axios';

const Auth = {
  async userLogin(body: LoginProps) {
    return await instance.post(`/pvAuth/login`, body);
  },

  async postAppsKey(body: AppsKeyProps) {
    return await instance.post(`/pvDashboard/get/application`, body);
  },

  async otpSend(body: SendOtpProps) {
    return await instance.post(`/pvAuth/user/send/otp`, body);
  },

  async otpVerify(body: OtpVerifyProps) {
    return await instance.post(`/pvAuth/user/otp/verify`, body);
  },

  async forgotPassword(body: ForgotPasswordProps) {
    return await instance.post(`/pvAuth/user/forgot/password`, body);
  },

  async resetPassword(body: ResetPasswordProps) {
    return await instance.post(`/pvAuth/reset/password`, body);
  },

  async userLogOut(body: LogOutProps) {
    return await instance.post(`/pvAuth/logout`, body);
  },

  async deleteUserAccount() {
    return await instance.delete(`/pvAuth/user/account/delete`);
  },

  async getCountryStateCity(pinCode?: number): Promise<AxiosResponse<PinCode>> {
    return await instance.get(`/pvDashboard/get/countryStateCity?pincode=${pinCode}`);
  },

  async getExitsEmployee(employee_id: number): Promise<AxiosResponse<ExitsEmployee>> {
    return await instance.get(`/pvDashboard/employee/detail?employee_id=${employee_id}`);
  },

  async userRegister(body: RegisterBody) {
    return await instance.post(`/pvAuth/register`, body);
  },

  async updateUserProfile(body: UserData) {
    const data = {
      ...body,
      phone_number: Number(body.phone_number),
      reference_phone_number: Number(body.reference_phone_number),
      user_hobby: convertToCodes(body.user_hobby, 'hobby_code') as UserHobby[],
    };

    return await instance.post(`/pvDashboard/update/profile`, data);
  },

  async mediaUpload({
    user_code,
    gov_document_type_name,
    gov_document,
    document_profile,
    other_media,
  }: MediaUploadBody) {
    const formData = new FormData();

    const appendFiles = (files: Image[]) => {
      files.forEach(file => {
        const rnFile = makeRNFile(file);

        formData.append('file', rnFile);
      });
    };

    appendFiles(gov_document || []);
    appendFiles(document_profile || []);
    appendFiles(other_media || []);

    if (gov_document_type_name) {
      formData.append(
        'gov_document',
        JSON.stringify(
          (gov_document || []).map(f => ({
            type: gov_document_type_name,
            name: f.filename,
          })),
        ),
      );
    }

    formData.append(
      'document_profile',
      JSON.stringify(
        (document_profile || []).map(f => ({
          type: 'profile',
          name: f.filename,
        })),
      ),
    );

    formData.append(
      'other_media',
      JSON.stringify(
        (other_media || []).map(f => ({
          type: 'other_media',
          name: f.filename,
        })),
      ),
    );

    const headers = await getHeaders({ multipart: true });

    return await instance.post(`/pvDashboard/media/upload/${user_code ?? 0}`, formData, {
      headers,
    });
  },

  async mediaRemove(media_code: string) {
    return await instance.delete(`/pvDashboard/media/delete?media_code=${media_code}`);
  },
};

export default Auth;
