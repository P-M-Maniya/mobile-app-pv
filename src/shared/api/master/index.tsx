import { instance } from '../axios';

export const Master = {
  async getMasterData(tabName: string) {
    return await instance.get(`/pvDashboard/autoPopulateMaster?tab_name=${tabName}`);
  },
};
