import { UserData } from '$api//auth/models.tsx';

export type UserState = {
  userData: UserData;

  updateUserData: (data: UserData) => void;
};
