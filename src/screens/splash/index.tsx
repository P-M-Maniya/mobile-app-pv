import { useNavigation } from '@react-navigation/native';
import ReactNativeIdfaAaid from '@sparkfabrik/react-native-idfa-aaid';
import React, { useEffect, useState } from 'react';
import DeviceInfo from 'react-native-device-info';
import FastImage from 'react-native-fast-image';
import Animated, {
  Easing,
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import Auth from '$api//auth';
import { deviceDetailProp } from '$api//auth/models';
import RNFastImage from '$components/FastImage';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import Wrapper from '$components/wrapper';
import styles from '$screens/splash/styles.ts';
import { authStore } from '$zustand/auth';
import { masterStore } from '$zustand/master';
import { UserState } from '$zustand/user/type.ts';

import { splashLogo, srkLogo } from '../../assets/images';
import { screenConstant } from '../../navigation/utils';
import constant from '../../shared/app-constant';
import { getItem, setItem, storageKey } from '../../shared/app-helper';
import { useTheme } from '../../shared/provider';

const AnimatedText = Animated.createAnimatedComponent(Text);
const AnimatedVStack = Animated.createAnimatedComponent(VStack);

const SplashScreen = () => {
  const { currentTheme } = useTheme();
  const navigation = useNavigation<any>();

  const { getAppsKey } = authStore();

  const {
    getApplicationMasterData,
    getCastMasterData,
    getEmploymentMasterData,
    getFamilyTypeMasterData,
    getFinancialClassMasterData,
    getHobbyMasterData,
    getMotherTongueMasterData,
    getReligionMasterData,
    getUserCategoryMasterData,
    getMaritalStatusMasterData,
    getHeightMasterData,
    getWeightMasterData,
    getHighestEducationMasterData,
    getGovDocumentMasterData,
    getGenderMasterData,
  } = masterStore();

  const logoOpacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);
  const [deviceInfo, setDeviceInfo] = useState<deviceDetailProp | null>(null);

  const checkOnboardingStatus = async () => {
    try {
      const hasCompletedOnboarding = await getItem<boolean>(storageKey.hasCompletedOnboarding);
      const token = await getItem<string>(storageKey.loginToken);
      const userDataStore = await getItem<{ state: UserState }>(storageKey.userData);

      let targetScreen = screenConstant.Onboarding;

      if (hasCompletedOnboarding === true) {
        if (token) {
          targetScreen = screenConstant.BottomTabNavigator;

          if (constant.isAdmin(userDataStore?.state?.userData?.user_category_name)) {
            targetScreen = screenConstant.AdminBottomNavigation;
          }
        } else {
          targetScreen = screenConstant.Login;
        }
      }

      navigation.replace(targetScreen);
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      navigation.replace(screenConstant.Onboarding);
    }
  };

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 1000, easing: Easing.linear }, finished1 => {
      if (finished1) {
        textOpacity.value = withTiming(1, { duration: 1000, easing: Easing.linear }, finished2 => {
          if (finished2) {
            scheduleOnRN(checkOnboardingStatus);
          }
        });
      }
    });
  }, [logoOpacity, textOpacity]);

  useEffect(() => {
    deviceDetail();
    getAllMasterData();
  }, []);

  useEffect(() => {
    if (deviceInfo) {
      Auth.postAppsKey({
        apps_key: constant.isIOS ? 'Iphone' : 'Android',
      }).then(res => {
        getAppsKey(res.data);
      });
    }
  }, [deviceInfo]);

  const getAllMasterData = () => {
    Promise.all([
      getApplicationMasterData(),
      getCastMasterData(),
      getEmploymentMasterData(),
      getFamilyTypeMasterData(),
      getFinancialClassMasterData(),
      getHobbyMasterData(),
      getMotherTongueMasterData(),
      getReligionMasterData(),
      getUserCategoryMasterData(),
      getMaritalStatusMasterData(),
      getHeightMasterData(),
      getWeightMasterData(),
      getHighestEducationMasterData(),
      getGovDocumentMasterData(),
      getGenderMasterData(),
    ]);
  };

  async function deviceDetail() {
    if (constant.isANDROID) {
      ReactNativeIdfaAaid.getAdvertisingInfo()
        .then(res => {
          if (!res.isAdTrackingLimited) {
            const device_details = {
              name: DeviceInfo.getModel(),
              model: DeviceInfo.getModel(),
              device_type: DeviceInfo.getSystemName(),
              version: DeviceInfo.getSystemVersion(),
              country: 'US',
              device_unique_id: res.id,
            };
            setDeviceInfo(device_details);
            setItem(storageKey.deviceDetails, device_details);
          } else {
            const device_details = {
              name: DeviceInfo.getModel(),
              model: DeviceInfo.getModel(),
              device_type: DeviceInfo.getSystemName(),
              version: DeviceInfo.getSystemVersion(),
              country: 'US',
              device_unique_id: res.id,
            };
            setDeviceInfo(device_details);

            setItem(storageKey.deviceDetails, device_details);
          }
        })
        .catch(() => {
          const device_details = {
            name: DeviceInfo.getModel(),
            model: DeviceInfo.getModel(),
            device_type: DeviceInfo.getSystemName(),
            version: DeviceInfo.getSystemVersion(),
            country: 'US',
            device_unique_id: null,
          };
          setDeviceInfo(device_details);

          setItem(storageKey.deviceDetails, device_details);
        });
    } else {
      const device_details = {
        name: DeviceInfo.getModel(),
        model: DeviceInfo.getModel(),
        device_type: DeviceInfo.getSystemName(),
        version: DeviceInfo.getSystemVersion(),
        country: 'US',
        device_unique_id: await DeviceInfo.getUniqueId(),
      };
      setDeviceInfo(device_details);

      setItem(storageKey.deviceDetails, device_details);
    }
  }

  const logoStyle = useAnimatedStyle(() => {
    return { opacity: logoOpacity.value };
  });

  const textStyle = useAnimatedStyle(() => {
    return { opacity: textOpacity.value };
  });

  const imageSize = constant.screenWidth - 80;

  return (
    <Wrapper
      align={'center'}
      addTop={false}
      justify={'space-between'}
      backgroundColor={currentTheme.colors.primary}>
      <VStack backgroundColor={currentTheme.colors.secondary} style={styles.containerTop} />

      <VStack style={styles.middleContainer}>
        <AnimatedVStack height={imageSize} width={imageSize} style={logoStyle}>
          <RNFastImage localSource={splashLogo} />
          <AnimatedText
            textAlign={'center'}
            color={currentTheme.colors.textWhite}
            size={'4xl'}
            family={'SegoeScript'}
            style={textStyle}
            translationKey={'appTitle'}
          />
        </AnimatedVStack>
      </VStack>

      <VStack align={'center'}>
        <Text textVariant={'body'} translationKey={'from'} color={currentTheme.colors.textWhite} />

        <HStack>
          <VStack height={20} width={20}>
            <RNFastImage localSource={srkLogo} resizeMode={FastImage.resizeMode.contain} />
          </VStack>

          <Spacer width={4} />

          <Text
            textVariant={'body'}
            translationKey={'srkExports'}
            color={currentTheme.colors.textWhite}
          />
        </HStack>
        <Spacer height={8} />
      </VStack>
    </Wrapper>
  );
};

export default SplashScreen;
