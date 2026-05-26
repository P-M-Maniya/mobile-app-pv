import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, TouchableOpacity } from 'react-native';
import { Image } from 'react-native-image-crop-picker';

import { Admin } from '$api//admin';
import { BroadcastMediaUploadBody } from '$api//admin/models';
import Button from '$components/button';
import CommonHeader from '$components/header';
import ImagePickerComponent from '$components/imagepicker';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import Text from '$components/text';
import TextInput from '$components/textinput';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';

import { formatDate } from '../../../shared/app-helper';
import appStyle from '../../../shared/app-style';
import { useTheme } from '../../../shared/provider';
import BroadcastListForUser from '../broadcastlistforuser';

import createStyles from './styles';

interface BroadcastData {
  title: string;
  description: string;
  endDate: string;
  media: any[];
  clearAllMedia: boolean;
}

type TabType = 'create' | 'broadcastList';

const CreateBroadcast = () => {
  const { currentTheme } = useTheme();
  const appStyles = appStyle();
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [broadcastData, setBroadcastdata] = useState<BroadcastData>({
    title: '',
    description: '',
    endDate: '',
    media: [],
    clearAllMedia: false,
  });
  const [errors, setErrors] = useState({
    title: '',
    description: '',
    endDate: '',
    media: '',
  });
  const [selectedTab, setSelectedTab] = useState<TabType>('create');

  const handleTabPress = (tab: TabType) => {
    setSelectedTab(tab);
  };

  const validateTitle = (value: string) => {
    if (!value.trim()) {
      return t('broadcast.titleValidation.titleIsRequired');
    } else if (value.trim().length < 3) {
      return t('broadcast.titleValidation.titleTooShort');
    } else if (value.trim().length > 30) {
      return t('broadcast.titleValidation.titleTooLong');
    }
    return '';
  };

  const validateDescription = (value: string) => {
    if (!value.trim()) {
      return t('broadcast.descriptionValidation.descriptionIsRequired');
    } else if (value.trim().length < 10) {
      return t('broadcast.descriptionValidation.descriptionTooShort');
    } else if (value.trim().length > 200) {
      return t('broadcast.descriptionValidation.descriptionTooLong');
    }
    return '';
  };

  const validateEndDate = (value: string) => {
    if (!value) {
      return t('broadcast.endDateValidation.endDateIsRequired');
    }
    return '';
  };

  const validateMedia = (value: any[]) => {
    if (!value || value.length === 0) {
      return t('broadcast.mediaValidation.mediaIsRequired');
    }
    return '';
  };

  const validateForm = () => {
    const newErrors = {
      title: validateTitle(broadcastData.title),
      description: validateDescription(broadcastData.description),
      endDate: validateEndDate(broadcastData.endDate),
      media: validateMedia(broadcastData.media),
    };

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== '');
  };

  const onSubmit = () => {
    if (!validateForm()) {
      return;
    }
    setIsLoading(true);
    const params = {
      broadcast_code: null,
      broadcast_title: broadcastData.title,
      broadcast_description: broadcastData.description.trim(),
      broadcast_expire_date: broadcastData.endDate,
    };

    Admin.broadcastUpsert(params)
      .then(res => {
        if (res.data && res.data[0].broadcast_code && broadcastData.media.length > 0) {
          uploadMedia(res.data[0].broadcast_code, broadcastData.media);
        } else {
          setIsLoading(false);
        }
      })
      .catch(error => {
        showToast('error', error.data.message);
        setIsLoading(false);
      });
  };

  const uploadMedia = (broadcast_code: number, broadcast_document: Image[]) => {
    const mediaUploadBody: BroadcastMediaUploadBody = {
      broadcast_code: broadcast_code,
      broadcast_document: broadcast_document,
    };

    mediaUpload(mediaUploadBody);
  };

  const mediaUpload = (_mediaUploadBody: BroadcastMediaUploadBody) => {
    Admin.broadcastMediaUpload(_mediaUploadBody)
      .then(() => {
        setIsLoading(false);

        showToast('success', t('toastMsg.broadcastSuccess'));
        setBroadcastdata({
          title: '',
          description: '',
          endDate: '',
          media: [],
          clearAllMedia: true,
        });
        setErrors({
          title: '',
          description: '',
          endDate: '',
          media: '',
        });
      })
      .catch(error => {
        showToast('error', error.data.message);
        setIsLoading(false);
      });
  };

  const isCreate = selectedTab === 'create';
  const isList = selectedTab === 'broadcastList';
  const styles = createStyles({ currentTheme, isCreate, isList });

  const createComponent = () => {
    return (
      <>
        <ScrollView style={appStyles.paddingHorizontal} showsVerticalScrollIndicator={false}>
          <TextInput
            label={'broadcast.broadcastTitle'}
            value={broadcastData.title}
            onChangeText={text => {
              setBroadcastdata({ ...broadcastData, title: text });
              setErrors({ ...errors, title: validateTitle(text) });
            }}
          />
          {errors.title ? <Text style={styles.errorText}>{errors.title}</Text> : null}

          <Spacer height={16} />

          <TextInput
            label={'broadcast.description'}
            value={broadcastData.description}
            multiline={true}
            onChangeText={text => {
              setBroadcastdata({ ...broadcastData, description: text });
              setErrors({ ...errors, description: validateDescription(text) });
            }}
          />
          {errors.description ? <Text style={styles.errorText}>{errors.description}</Text> : null}

          <Spacer height={16} />

          <TextInput
            placeholder="DD-MM-YYYY"
            label={'broadcast.expireDate'}
            keyboardType="number-pad"
            value={broadcastData.endDate}
            onChangeText={text => {
              const textFormat = formatDate(text, true);
              setBroadcastdata({ ...broadcastData, endDate: textFormat });
              setErrors({ ...errors, endDate: validateEndDate(textFormat) });
            }}
          />
          {errors.endDate ? <Text style={styles.errorText}>{errors.endDate}</Text> : null}

          <Spacer height={16} />

          <ImagePickerComponent
            clearAllImages={broadcastData.clearAllMedia}
            selectionLimit={3}
            isProfilePhoto={false}
            sectionTitle={'broadcast.broadcastMedia'}
            aspectRatio={{ height: 1000, width: 1600 }}
            onImagesSelected={_values => {
              setBroadcastdata({ ...broadcastData, media: _values, clearAllMedia: false });
              setErrors({ ...errors, media: validateMedia(_values) });
            }}
          />
          {errors.media ? <Text style={styles.errorText}>{errors.media}</Text> : null}
        </ScrollView>
        <Button
          loading={isLoading}
          translationKey={'submit'}
          style={styles.addButtonContainer}
          onPress={() => onSubmit()}
        />
      </>
    );
  };

  return (
    <Wrapper
      justify="flex-start"
      backgroundColor={currentTheme.colors.background}
      addBottom={false}>
      <CommonHeader title={t('broadcast.title')} />

      <Spacer height={16} />
      <HStack style={appStyles.paddingHorizontal}>
        <TouchableOpacity
          disabled={isCreate}
          activeOpacity={0.7}
          onPress={() => handleTabPress('create')}
          style={[appStyles.fullScreen, styles.inYouTab]}>
          <Text
            size={'xs'}
            family={'bold'}
            color={isCreate ? currentTheme.colors.background : currentTheme.colors.text}
            translationKey={'create'}
          />
        </TouchableOpacity>
        <TouchableOpacity
          disabled={isList}
          activeOpacity={0.7}
          onPress={() => handleTabPress('broadcastList')}
          style={[appStyles.fullScreen, styles.byMeTab]}>
          <Text
            size={'xs'}
            family={'bold'}
            color={isList ? currentTheme.colors.background : currentTheme.colors.text}
            translationKey={'broadcastList'}
          />
        </TouchableOpacity>
      </HStack>
      <Spacer height={16} />
      {selectedTab === 'create' ? createComponent() : <BroadcastListForUser hideHeader={true} />}
    </Wrapper>
  );
};

export default CreateBroadcast;
