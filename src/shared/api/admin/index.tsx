import { Image } from 'react-native-image-crop-picker';

import { getHeaders, instance } from '$api//axios.ts';

import { makeRNFile } from '../../app-helper';

import { BroadcastMediaUploadBody, BroadcastProps, GenerateTokenHCISBody } from './models';

export const Admin = {
  async getInquiryUserData() {
    return await instance.get('/pvDashboard/admin/interested/View');
  },

  async broadcastUpsert(body: BroadcastProps) {
    return await instance.post(`/pvDashboard/broadcast/messenger`, body);
  },

  async getBroadcastList() {
    return await instance.get(`/pvDashboard/broadcast/View`);
  },

  async broadcastDelete(broadcast_code: number) {
    const params = new URLSearchParams();
    if (broadcast_code) {
      params.append('broadcast_code', broadcast_code.toString());
    }

    const url = params.toString()
      ? `/pvDashboard/broadcast/Delete?${params}`
      : '/pvDashboard/broadcast/Delete';

    return instance.delete(url);
  },

  async broadcastMediaUpload({ broadcast_code, broadcast_document }: BroadcastMediaUploadBody) {
    const formData = new FormData();

    const appendFiles = (files: Image[]) => {
      files.forEach(file => {
        const rnFile = makeRNFile(file);

        formData.append('file', rnFile);
      });
    };

    appendFiles(broadcast_document || []);

    formData.append(
      'broadcast_document',
      JSON.stringify(
        (broadcast_document || []).map(f => ({
          type: 'broadcast',
          name: f.filename,
        })),
      ),
    );

    const headers = await getHeaders({ multipart: true });

    return await instance.post(
      `/pvDashboard/broadcast/media/upload/${broadcast_code ?? 0}`,
      formData,
      {
        headers,
      },
    );
  },

  async generateTokenHCIS(body: GenerateTokenHCISBody) {
    return await instance.post(`/pvDashboard/generate/token`, body);
  },
};
