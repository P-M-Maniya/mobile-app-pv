import { useNavigation } from '@react-navigation/native';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import Auth from '$api//auth';
import { deviceDetailProp, MediaUploadBody, RegisterBody, UserHobby } from '$api//auth/models.tsx';
import MultiStepForm from '$components/multiStepAuthForm';
import { FormValues } from '$components/multiStepAuthForm/utils.ts';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';
import { authStore } from '$zustand/auth';
import { RegisterUserData } from '$zustand/auth/type.ts';
import { masterStore } from '$zustand/master';
import { userStore } from '$zustand/user';

import { screenConstant } from '../../../navigation/utils.ts';
import {
  convertToCodes,
  findChanges,
  getItem,
  masterCodeToName,
  removeEmptyFields,
  storageKey,
  transformMedia,
} from '../../../shared/app-helper';
import { useTheme } from '../../../shared/provider';

const validate = (values: Partial<FormValues>) => {
  const errors: Partial<FormValues> = {};

  if (!values.document_profile || values.document_profile?.length === 0) {
    errors.document_profile = 'mediaDetails.validation.profilePhotoIsRequired';
  }

  return errors;
};

interface MediaDetailsProps {
  route: { params?: { isEdit?: boolean } };
}

const MediaDetails = ({ route }: MediaDetailsProps) => {
  const { isEdit = false } = route.params || {};

  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { govDocumentMasterData } = masterStore();
  const { register_data, updateRegisterData } = authStore();
  const { userData, updateUserData } = userStore();

  const handleSubmit = (values: Partial<FormValues>) => {
    if (!isEdit) {
      updateRegisterData(values);
      manageRegisterUser({ ...register_data, ...values } as RegisterUserData);
    } else {
      uploadMedia(userData.user_code, values as RegisterUserData);
    }
  };

  const handlePrevious = () => {
    navigation.goBack();
  };

  const manageRegisterUser = async (_registerUserdata: RegisterUserData) => {
    const deviceDetails: deviceDetailProp | undefined = await getItem(storageKey.deviceDetails);

    if (deviceDetails) {
      setIsLoading(true);

      const body: RegisterBody = {
        ...register_data,
        phone_number: Number(register_data.phone_number),
        reference_phone_number: Number(register_data.reference_phone_number),
        user_hobby: convertToCodes(_registerUserdata.user_hobby, 'hobby_code') as UserHobby[],
        device_details: [
          {
            name: deviceDetails.name,
            device_unique_id: deviceDetails.device_unique_id,
            device_type: deviceDetails.device_type,
            device_model: deviceDetails.model,
            device_os_version: deviceDetails.version,
          },
        ],
      };

      const requestObj = removeEmptyFields(body) as RegisterBody;

      Auth.userRegister(requestObj)
        .then(response => {
          updateUserData(response.data[0]);

          uploadMedia(response.data[0].user_code, _registerUserdata);
        })
        .catch(error => {
          showToast('error', error.data.message);
          setIsLoading(false);
        });
    }
  };

  const uploadMedia = (user_code: number, _registerUserdata: RegisterUserData) => {
    if (!isEdit) {
      const gov_document = masterCodeToName(
        govDocumentMasterData,
        'gov_document_type_code',
        _registerUserdata.gov_document_type_code,
      );

      const mediaUploadBody: MediaUploadBody = {
        user_code: user_code,
        gov_document: _registerUserdata.gov_document,
        gov_document_type_name: gov_document?.gov_document_type_name,
        document_profile: _registerUserdata.document_profile,
        other_media: _registerUserdata.other_media,
      };
      mediaUpload(mediaUploadBody);
    } else {
      setIsLoading(true);

      const gov_documentChanges = findChanges(
        userData.gov_document || [],
        _registerUserdata.gov_document || [],
      );

      const document_profileChanges = findChanges(
        userData.document_profile || [],
        _registerUserdata.document_profile || [],
      );

      const other_mediaChanges = findChanges(userData.other_media, _registerUserdata.other_media);

      const haveMediaRemove = other_mediaChanges.removed.length > 0;
      const haveMediaUpload =
        document_profileChanges.added.length > 0 ||
        other_mediaChanges.added.length > 0 ||
        gov_documentChanges.added.length > 0;

      if (haveMediaRemove) {
        removeMedia(other_mediaChanges.removed.toString(), haveMediaUpload);
      }

      if (haveMediaUpload) {
        const gov_document = masterCodeToName(
          govDocumentMasterData,
          'gov_document_type_code',
          _registerUserdata.gov_document_type_code,
        );

        const mediaUploadBody: MediaUploadBody = {
          user_code: user_code,
          gov_document: _registerUserdata.gov_document,
          gov_document_type_name: gov_document?.gov_document_type_name,
          document_profile: document_profileChanges.added,
          other_media: other_mediaChanges.added,
        };

        mediaUpload(mediaUploadBody);
      }
    }
  };

  const mediaUpload = (_mediaUploadBody: MediaUploadBody) => {
    Auth.mediaUpload(_mediaUploadBody)
      .then(response => {
        updateUserData(response.data);
        setIsLoading(false);

        if (!isEdit) {
          navigation.replace(screenConstant.BottomTabNavigator);
          showToast('success', t('toastMsg.registeredSuccessfully'));
        } else {
          showToast('success', t('toastMsg.profileDetailsUpdatedSuccessfully'));

          navigation.goBack();
        }
      })
      .catch(error => {
        showToast('error', error.data.message);
        setIsLoading(false);
      });
  };

  const removeMedia = (media_code: string, notAdd = false) => {
    Auth.mediaRemove(media_code)
      .then(response => {
        if (!notAdd) {
          updateUserData({ ...userData, ...response.data });
          setIsLoading(false);
          navigation.goBack();
        }
      })
      .catch(() => {
        showToast('error', t('toastMsg.noMediaWasFound'));
        if (!notAdd) {
          setIsLoading(false);
        }
      });
  };

  const initialValues = useMemo(() => {
    if (!isEdit) {
      return {
        document_profile: register_data.document_profile,
        other_media: register_data.other_media,
      };
    }

    return {
      document_profile: transformMedia(userData.document_profile),
      other_media: transformMedia(userData.other_media),
    };
  }, [register_data, userData, isEdit]);

  return (
    <Wrapper backgroundColor={currentTheme.colors.background} justify={'flex-start'}>
      <MultiStepForm
        data={{
          title: 'mediaDetails.title',
          screenIcon: 'interested',
          fields: [
            {
              name: 'document_profile',
              label: 'mediaDetails.fields.profilePhoto',
              type: 'attachment',
              selectionLimit: 1,
              isProfile: true,
              required: true,
            },
            {
              name: 'other_media',
              label: 'mediaDetails.fields.otherMedias',
              type: 'attachment',
              selectionLimit: 6,
              imageAspectRatio: {
                width: 800,
                height: 1000,
              },
            },
          ],
        }}
        initialValues={initialValues}
        validate={validate}
        onSubmit={handleSubmit}
        onPrevious={handlePrevious}
        leftButtonTranslationKey={isEdit ? 'back' : undefined}
        rightButtonTranslationKey={'submit'}
        isLoading={isLoading}
      />
    </Wrapper>
  );
};

export default MediaDetails;
