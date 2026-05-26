import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, TouchableOpacity } from 'react-native';

import BiodataPDFGenerator from '$components/biodatapdf';
import RNFastImage from '$components/FastImage';
import CommonHeader from '$components/header';
import SectionView, { ProfileSection } from '$components/sectionView';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import Wrapper from '$components/wrapper';
import createStyles from '$screens/profile/styles.ts';
import { sections } from '$screens/profile/utils.ts';
import { userStore } from '$zustand/user';

import { screenConstant } from '../../navigation/utils';
import { useTheme } from '../../shared/provider';

const Profile = () => {
  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const styles = createStyles({ currentTheme });

  const navigation = useNavigation<any>();
  const { userData } = userStore();

  const text1 = `${userData?.first_name ?? ''} ${userData?.last_name ?? ''}`.trim();

  const onPressManage = (value: ProfileSection) => {
    switch (value.name) {
      case 'generalInformation':
        navigation.navigate(screenConstant.Register, { isEdit: true });
        break;

      case 'basicDetails':
        navigation.navigate(screenConstant.BasicDetails, { isEdit: true });
        break;

      case 'religionDetails':
        navigation.navigate(screenConstant.ReligiousDetails, { isEdit: true });
        break;

      case 'personalDetails':
        navigation.navigate(screenConstant.PersonalDetails, { isEdit: true });
        break;

      case 'familyBackground':
        navigation.navigate(screenConstant.FamilyBackground, { isEdit: true });
        break;

      case 'maternalDetails':
        navigation.navigate(screenConstant.MaternalDetails, { isEdit: true });
        break;

      case 'professionalDetails':
        navigation.navigate(screenConstant.ProfessionalDetails, { isEdit: true });
        break;

      case 'otherDetails':
        navigation.navigate(screenConstant.OtherDetails, { isEdit: true });
        break;

      case 'mediaDetails':
        navigation.navigate(screenConstant.MediaDetails, { isEdit: true });
        break;

      default:
        return;
    }
  };

  return (
    <Wrapper justify="flex-start" backgroundColor={currentTheme.colors.background}>
      <CommonHeader title={t('profile')} showBack={true} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}>
        <Spacer height={20} />

        <VStack align={'center'} style={styles.imageContainer}>
          <RNFastImage
            uri={userData?.document_profile?.[0]?.file_url}
            style={styles.imageContainer}
          />

          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.editIconContainer}
            onPress={() => {
              navigation.navigate(screenConstant.MediaDetails, { isEdit: true });
            }}>
            <Text color={currentTheme.colors.text} family={'icon'} size={'sm'} text={'edit'} />
          </TouchableOpacity>
        </VStack>

        <Spacer height={8} />
        <Text textVariant="title" color={currentTheme.colors.text} text={text1} />
        <Spacer height={8} />
        <BiodataPDFGenerator />
        <Spacer height={20} />

        {sections.map(section => (
          <SectionView
            key={section.name}
            section={section}
            userData={userData}
            onPressSection={onPressManage}
          />
        ))}
      </ScrollView>
    </Wrapper>
  );
};

export default Profile;
