import React, { useState } from 'react';
import { ScrollView, StyleProp, TouchableOpacity } from 'react-native';
import { ImageStyle } from 'react-native-fast-image';

import { GOVDocument, OtherMedia, UserData, UserHobby } from '$api//auth/models.tsx';
import Divider from '$components/divider';
import RNFastImage from '$components/FastImage';
import createStyles from '$components/sectionView/styles.ts';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';

import constant from '../../shared/app-constant';
import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

interface SectionField {
  label: string;
  key: keyof UserData;
  type?: 'image' | 'text' | 'hobby';
  style?: StyleProp<ImageStyle>;
  numberOfLinesValue?: number;
  conditionKey?: keyof UserData;
}

interface SectionName {
  name:
    | 'mediaDetails'
    | 'generalInformation'
    | 'IDInformation'
    | 'basicDetails'
    | 'religionDetails'
    | 'personalDetails'
    | 'familyBackground'
    | 'maternalDetails'
    | 'professionalDetails'
    | 'otherDetails';
}

export interface ProfileSection extends SectionName {
  title: string;
  editable: boolean;
  type?: 'other_media';
  fields?: SectionField[];
}

interface SectionProps {
  section: ProfileSection;
  userData: UserData;
  onPressSection?: (data: ProfileSection) => void;
}

const SectionView = ({ section, userData, onPressSection }: SectionProps) => {
  const { currentTheme } = useTheme();
  const appStyles = appStyle(currentTheme);
  const styles = createStyles({ currentTheme });

  const [imageContainerWidth, setImageContainerWidth] = useState<number>(0);

  const formatString = (
    value: UserData[keyof UserData],
    fieldType?: 'image' | 'text' | 'hobby',
  ): string => {
    if (fieldType === 'hobby' && Array.isArray(value)) {
      return (value as UserHobby[]).map(hobby => hobby.hobby_name).join(', ') || '-';
    }

    if (fieldType === 'image' && Array.isArray(value)) {
      return (value as GOVDocument[])[0]?.file_url;
    }

    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }

    if (typeof value === 'number') {
      let tempValue: number | string = value;
      if (value === 0) {
        tempValue = '-';
      }

      return tempValue.toString();
    }

    if (Array.isArray(value)) {
      return value.join(', ') || '-';
    }

    return value?.toString()?.trim() || '-';
  };

  return (
    <>
      {section.type === 'other_media' ? (
        <VStack
          onLayout={event => setImageContainerWidth(event.nativeEvent.layout.width)}
          backgroundColor={currentTheme.colors.background}
          width={constant.screenWidth - 32}
          style={[appStyles.smallShadow, styles.container]}>
          <HStack
            justify={'space-between'}
            backgroundColor={currentTheme.colors.border}
            style={styles.rowContainer}>
            <Text
              numberOfLines={1}
              textVariant={'subtitle'}
              color={currentTheme.colors.primary}
              translationKey={section.title}
            />
            {section.editable && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  if (onPressSection) {
                    onPressSection(section);
                  }
                }}
                hitSlop={{ right: 12, bottom: 12, left: 12, top: 12 }}>
                <Text color={currentTheme.colors.text} family={'icon'} size={'sm'} text={'edit'} />
              </TouchableOpacity>
            )}
          </HStack>

          <ScrollView
            horizontal={true}
            nestedScrollEnabled={true}
            showsHorizontalScrollIndicator={false}>
            {Array.isArray(userData[section.type]) &&
              userData[section.type].length > 0 &&
              userData[section.type].map((item: OtherMedia, idx: number) => {
                const imageWidth = (imageContainerWidth - 60) / 3;

                return (
                  <RNFastImage
                    key={idx}
                    uri={item?.file_url}
                    style={[
                      styles.defaultImage,
                      {
                        width: imageWidth,
                        height: imageWidth * 1.25,
                      },
                    ]}
                  />
                );
              })}
          </ScrollView>
        </VStack>
      ) : (
        <VStack
          backgroundColor={currentTheme.colors.background}
          width={constant.screenWidth - 32}
          style={[appStyles.smallShadow, styles.container]}>
          <HStack
            justify={'space-between'}
            backgroundColor={currentTheme.colors.border}
            style={styles.rowContainer}>
            <Text
              numberOfLines={1}
              textVariant={'subtitle'}
              color={currentTheme.colors.primary}
              translationKey={section.title}
            />
            {section.editable && (
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  if (onPressSection) {
                    onPressSection(section);
                  }
                }}
                hitSlop={{ right: 12, bottom: 12, left: 12, top: 12 }}>
                <Text color={currentTheme.colors.text} family={'icon'} size={'sm'} text={'edit'} />
              </TouchableOpacity>
            )}
          </HStack>
          {section.fields?.map((field, fide) => {
            if (field.conditionKey && !userData[field.conditionKey]) return null;

            const value = userData[field.key];

            return (
              <React.Fragment key={field.label}>
                {fide > 0 && (
                  <Divider color={currentTheme.colors.border} thickness={0.5} noNeedFlex={true} />
                )}
                <HStack style={styles.rowContainer}>
                  <Text
                    numberOfLines={1}
                    textVariant={'subtitle'}
                    color={currentTheme.colors.text}
                    style={appStyles.fullScreen}
                    translationKey={field.label}
                  />
                  {field.key === 'gov_document' ? (
                    <VStack style={appStyles.fullScreen}>
                      <RNFastImage style={field.style} uri={formatString(value, field.type)} />
                    </VStack>
                  ) : (
                    <Text
                      numberOfLines={field.numberOfLinesValue || 1}
                      textVariant={'subtitle'}
                      color={currentTheme.colors.text}
                      style={appStyles.fullScreen}
                      text={formatString(value, field.type)}
                    />
                  )}
                </HStack>
              </React.Fragment>
            );
          })}
        </VStack>
      )}
      <Spacer height={20} />
    </>
  );
};

export default SectionView;
