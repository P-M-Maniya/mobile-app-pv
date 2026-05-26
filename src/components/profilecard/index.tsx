import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { TouchableOpacity } from 'react-native';

import RNFastImage from '$components/FastImage';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import { userStore } from '$zustand/user';

import { screenConstant } from '../../navigation/utils';
import constant from '../../shared/app-constant';
import { checkProfileCompletion } from '../../shared/app-helper';
import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

import createStyles from './styles';

interface IProps {
  disabled?: boolean;
}

const ProfileCard: React.FC<IProps> = ({ disabled = false }) => {
  const navigation = useNavigation<any>();
  const { userData } = userStore();
  const { currentTheme } = useTheme();
  const appStyles = appStyle(currentTheme);
  const styles = createStyles({ currentTheme });
  const isAdmin = constant.isAdmin(userData.user_category_name);

  const isProfileComplete = checkProfileCompletion(userData);

  const text1 = `${userData?.user_full_name ?? ''}`.trim();
  const text2 = `${isAdmin ? userData?.phone_number : (userData?.cast_name ?? '')}`.trim();

  if (isAdmin) {
    return (
      <VStack style={[appStyles.smallShadow, styles.mainProfileView]}>
        <Text textVariant={'title'} color={currentTheme.colors.text} text={text1} />
        <Spacer height={2} />
        <Text textVariant={'subtitle'} color={currentTheme.colors.text} text={text2} />
      </VStack>
    );
  }

  return (
    <TouchableOpacity
      disabled={disabled}
      style={styles.mainProfileView}
      activeOpacity={0.7}
      onPress={() => {
        navigation.navigate(screenConstant.Profile);
      }}>
      <RNFastImage uri={userData?.document_profile?.[0]?.file_url} style={styles.profileImage} />
      <Spacer height={8} />
      <Text
        textVariant={'title'}
        textAlign="center"
        color={currentTheme.colors.text}
        text={text1}
      />
      <Spacer height={2} />
      <Text textVariant={'subtitle'} color={currentTheme.colors.text} text={text2} />
      <Spacer height={2} />

      {!isProfileComplete && (
        <HStack justify="center">
          <VStack style={styles.dotView} />

          <Spacer width={4} />

          <Text
            textVariant={'caption-bold'}
            color={currentTheme.colors.primary}
            translationKey={'profileNotComplete'}
          />
        </HStack>
      )}
    </TouchableOpacity>
  );
};

export default ProfileCard;
