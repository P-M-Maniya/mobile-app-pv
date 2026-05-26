import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, Linking, StyleProp } from 'react-native';
import { ImageStyle } from 'react-native-fast-image';
import ImagePicker, { Image, Options } from 'react-native-image-crop-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BottomSheet from '$components/bottomsheet';
import RNFastImage from '$components/FastImage';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';

import { onAlert, requestGalleryPermission } from '../../shared/app-helper';
import { useTheme } from '../../shared/provider';

import createStyles from './styles';

interface ImagePickerComponentProps {
  onImagesSelected?: (value: Image[]) => void;
  title?: string;
  subtitle?: string;
  selectionLimit?: number; // 1 for single, >1 for multiple
  sectionTitle?: string;
  imageStyle?: StyleProp<ImageStyle>;
  isProfilePhoto?: boolean;
  initialData?: Image[];
  aspectRatio?: {
    width: number;
    height: number;
  };
  clearAllImages?: boolean;
}

const ImagePickerComponent: React.FC<ImagePickerComponentProps> = ({
  onImagesSelected,
  title,
  subtitle = '',
  selectionLimit = 1,
  sectionTitle,
  imageStyle = {},
  isProfilePhoto = false,
  initialData,
  aspectRatio,
  clearAllImages = false,
}) => {
  const { t } = useTranslation();

  if (!title) {
    title = 'profileUploadTitle';
  }

  if (!sectionTitle) {
    sectionTitle = 'profileSectionTitle';
  }

  const { currentTheme } = useTheme();
  const { bottom } = useSafeAreaInsets();

  const styles = createStyles({ currentTheme, bottom });
  const [imageContainerWidth, setImageContainerWidth] = useState<number>(0);
  const [selectedImages, setSelectedImages] = useState<Image[]>(
    initialData && initialData?.length > 0 ? initialData : [],
  );
  const [pickerSheet, setPickerSheet] = useState<boolean>(false);

  useEffect(() => {
    if (clearAllImages) {
      setSelectedImages([]);
    }
  }, [clearAllImages]);

  const openPickerSheet = () => {
    setPickerSheet(true);
  };

  const closePickerSheet = () => {
    setPickerSheet(false);
  };

  const managePermission = async (pickFromGallery = false) => {
    const hasPermission = !pickFromGallery ? true : await requestGalleryPermission();

    if (!hasPermission) {
      onAlert('Permission Required', 'Please grant gallery permission to select images', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Open Settings', onPress: () => Linking.openSettings() },
      ]);
      return;
    }

    openGallery(pickFromGallery);
  };

  const openGallery = (pickFromGallery = false) => {
    const options: Options = {
      mediaType: 'photo',
      compressImageQuality: 0.8,
      cropperCircleOverlay: isProfilePhoto,
      cropping: true,
      showCropFrame: true,
      showCropGuidelines: true,
      includeBase64: false,
      width: aspectRatio && !isProfilePhoto ? aspectRatio.width : 512,
      height: aspectRatio && !isProfilePhoto ? aspectRatio.height : 512,
    };

    const ImagePickers = pickFromGallery
      ? ImagePicker.openPicker(options)
      : ImagePicker.openCamera(options);

    ImagePickers.then(handleImageResponse).catch(error => {
      if (error.message.includes('User cancelled')) {
        return;
      }
      if (error.message.includes('permission')) {
        onAlert('Permission Denied', 'Please enable gallery access in settings', [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Open Settings', onPress: () => Linking.openSettings() },
        ]);
      } else {
        console.warn(error.message);
      }
    });
  };

  const handleImageResponse = (response: Image | Image[]) => {
    let newImages: Image[] = Array.isArray(response) ? response : [response];
    newImages = newImages.filter(img => img.path !== '');

    if (selectionLimit === 1) {
      setSelectedImages(newImages);
    } else {
      const availableSlots = selectionLimit - selectedImages.length;
      const imagesToAdd = newImages.slice(0, availableSlots);
      setSelectedImages(prev => [...prev, ...imagesToAdd]);
    }

    const updatedImages =
      selectionLimit === 1
        ? newImages
        : [...selectedImages, ...newImages.slice(0, selectionLimit - selectedImages.length)];

    if (onImagesSelected) {
      onImagesSelected(updatedImages);
    }
  };

  const removeImage = (path: string | undefined) => {
    const updatedImages = selectedImages.filter(img => img.path !== path);
    setSelectedImages(updatedImages);

    if (onImagesSelected) {
      onImagesSelected(updatedImages);
    }
  };

  const renderSingleImagePicker = () => (
    <VStack>
      <Text textVariant="subtitle" color={currentTheme.colors.text} translationKey={sectionTitle} />
      <VStack>
        {selectedImages.length > 0 ? (
          <VStack align={isProfilePhoto ? 'center' : undefined}>
            {isProfilePhoto ? (
              <VStack>
                <RNFastImage
                  uri={selectedImages[0].path}
                  style={[styles.selectedImage, imageStyle]}
                />
                <TouchableOpacity
                  style={styles.removeButtonSingle}
                  onPress={() => removeImage(selectedImages[0].path)}>
                  <Text
                    color={currentTheme.colors.textWhite}
                    family={'icon'}
                    size={'sm'}
                    text={'close'}
                  />
                </TouchableOpacity>
              </VStack>
            ) : (
              <TouchableOpacity onPress={openPickerSheet}>
                <RNFastImage
                  uri={selectedImages[0].path}
                  style={[styles.selectedImage2, imageStyle]}
                />
              </TouchableOpacity>
            )}
          </VStack>
        ) : (
          <TouchableOpacity style={styles.uploadButton} onPress={openPickerSheet}>
            <Text
              color={currentTheme.colors.primary}
              family={'icon'}
              size={'4xl'}
              text={'upload'}
            />
            <Text color={currentTheme.colors.text} textVariant="subtitle" translationKey={title} />
            <Text
              color={currentTheme.colors.text}
              textAlign="center"
              textVariant="caption"
              translationKey={subtitle}
            />
          </TouchableOpacity>
        )}
      </VStack>
    </VStack>
  );

  const renderMultipleImagePicker = () => (
    <VStack onLayout={event => setImageContainerWidth(event.nativeEvent.layout.width)}>
      <Text color={currentTheme.colors.text} textVariant="subtitle" translationKey={sectionTitle} />

      {selectedImages.length < selectionLimit && (
        <TouchableOpacity style={styles.uploadButton} onPress={openPickerSheet}>
          <Text color={currentTheme.colors.primary} family={'icon'} size={'4xl'} text={'upload'} />
          <Text color={currentTheme.colors.text} textVariant="subtitle">
            {t('maxFilesSelected', { count: selectionLimit - selectedImages.length })}
          </Text>
          <Text color={currentTheme.colors.text} textVariant="caption" translationKey={subtitle} />
        </TouchableOpacity>
      )}

      {selectedImages.length > 0 && (
        <HStack justify={'flex-start'} style={styles.imageGrid}>
          {selectedImages.map(item => {
            const imageWidth =
              sectionTitle === 'broadcast.broadcastMedia'
                ? imageContainerWidth - 16
                : (imageContainerWidth - 48) / 3;

            return (
              <VStack key={item.path}>
                <RNFastImage
                  uri={item.path}
                  style={[
                    styles.thumbnailImage,
                    {
                      width: imageWidth,
                      height:
                        sectionTitle === 'broadcast.broadcastMedia'
                          ? imageWidth / 1.6
                          : imageWidth * 1.25,
                    },
                  ]}
                />

                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeImage(item.path)}>
                  <Text
                    color={currentTheme.colors.textWhite}
                    family={'icon'}
                    text={'close'}
                    size="sm"
                  />
                </TouchableOpacity>
              </VStack>
            );
          })}
        </HStack>
      )}
    </VStack>
  );

  return (
    <>
      {selectionLimit === 1 ? renderSingleImagePicker() : renderMultipleImagePicker()}
      <BottomSheet
        isVisible={pickerSheet}
        onClose={closePickerSheet}
        containerStyle={styles.containerStyle}>
        <VStack>
          <Text
            textVariant={'title'}
            textAlign={'center'}
            text={'Choose image'}
            color={currentTheme.colors.text}
          />

          <Spacer height={16} />

          <HStack>
            <TouchableOpacity
              onPress={() => {
                closePickerSheet();
                managePermission();
              }}
              activeOpacity={0.7}
              style={styles.optionBtn}>
              <Text
                size="2xl"
                family={'icon'}
                text={'check-circle'}
                color={currentTheme.colors.primary}
              />
              <Spacer height={8} />
              <Text color={currentTheme.colors.text} textVariant={'subtitle'} text={'Camera'} />
            </TouchableOpacity>

            <Spacer width={16} />

            <TouchableOpacity
              onPress={() => {
                closePickerSheet();
                managePermission(true);
              }}
              activeOpacity={0.7}
              style={styles.optionBtn}>
              <Text
                size="2xl"
                family={'icon'}
                text={'check-circle'}
                color={currentTheme.colors.primary}
              />
              <Spacer height={8} />
              <Text
                color={currentTheme.colors.text}
                textVariant={'subtitle'}
                text={'Photo Library'}
              />
            </TouchableOpacity>
          </HStack>
        </VStack>
      </BottomSheet>
    </>
  );
};

export default ImagePickerComponent;
