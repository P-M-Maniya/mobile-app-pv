import { useNavigation } from '@react-navigation/native';
import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Animated, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '$components/button';
import RNFastImage from '$components/FastImage';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import Wrapper from '$components/wrapper';

import {
  onboard2,
  onboard21,
  onboard22,
  onboard3,
  profile1,
  profile2,
  profile3,
  profile4,
  profile5,
} from '../../assets/images';
import { screenConstant } from '../../navigation/utils';
import constant from '../../shared/app-constant';
import { setItem, storageKey } from '../../shared/app-helper';
import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

import createStyles from './styles';

const AnimatedVStack = Animated.createAnimatedComponent(VStack);

const OnboardingScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { currentTheme } = useTheme();
  const styles = createStyles({ currentTheme });
  const { top, bottom } = useSafeAreaInsets();

  const appStyles = appStyle();
  const { t } = useTranslation();

  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const onboardingData = [
    {
      id: 1,
      title: t('findYour'),
      subtitle: t('perfectMatchToday'),
      description: t('joinUsAndSocialize'),
      screen: 'findMatch',
    },
    {
      id: 2,
      title: t('yourLoveStory'),
      subtitle: t('ourInnovation'),
      description: t('connectingHearts'),
      screen: 'loveStory',
    },
    {
      id: 3,
      title: t('whereLove'),
      subtitle: t('meetsForever'),
      description: t('lovePerfectMatch'),
      screen: 'forever',
    },
  ];

  const goToNext = () => {
    setItem(storageKey.hasCompletedOnboarding, true);
    navigation.navigate(screenConstant.Login);
  };

  const skip = () => {
    setItem(storageKey.hasCompletedOnboarding, true);
    navigation.navigate(screenConstant.Login);
  };

  const renderFindMatchScreen = () => (
    <VStack style={styles.backgroundCircle}>
      <HStack justify={'flex-end'}>
        <FloatingProfile
          source={profile1}
          style={[styles.profile, styles.profile1]}
          delay={0}
          index={0}
        />
        <FloatingProfile
          source={profile2}
          style={[styles.profile, styles.profile2]}
          delay={200}
          index={1}
        />
      </HStack>

      <FloatingProfile
        source={profile3}
        style={[styles.profile, styles.profile3]}
        delay={400}
        index={2}
      />
      <FloatingProfile
        source={profile4}
        style={[styles.profile, styles.profile4]}
        delay={600}
        index={3}
      />
      <FloatingProfile
        source={profile5}
        style={[styles.profile, styles.profile5]}
        delay={800}
        index={4}
      />
    </VStack>
  );

  const renderLoveStoryScreen = () => (
    <HStack>
      <RNFastImage localSource={onboard21} style={[styles.coupleImage, styles.maleImage]} />
      <RNFastImage localSource={onboard22} style={[styles.coupleImage, styles.femaleImage]} />
      <PulsingHeart />
    </HStack>
  );

  const renderForeverScreen = () => (
    <VStack style={styles.backgroundCircle}>
      <SlideInImage
        source={onboard3}
        style={styles.foreverLoveImage}
        isActive={currentIndex === 2}
      />
    </VStack>
  );

  const renderScreen = (screenType: string) => {
    switch (screenType) {
      case 'findMatch':
        return renderFindMatchScreen();
      case 'loveStory':
        return renderLoveStoryScreen();
      case 'forever':
        return renderForeverScreen();
      default:
        return null;
    }
  };

  return (
    <Wrapper style={styles.container} addTop={false}>
      {currentIndex !== onboardingData.length - 1 && (
        <Button
          backgroundColor={currentTheme.colors.transparent}
          style={[styles.skipButton, { top: top }]}
          onPress={skip}
          title={t('skip')}
          textStyle={{ color: currentTheme.colors.textWhite }}
        />
      )}

      <FlatList
        ref={flatListRef}
        bounces={false}
        style={appStyles.fullScreen}
        data={onboardingData}
        pagingEnabled
        horizontal
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{
          itemVisiblePercentThreshold: 50,
        }}
        renderItem={({ item, index }) => {
          return (
            <VStack key={item.id} style={styles.slide} justify={'space-around'}>
              {renderScreen(item.screen)}

              <AnimatedTextContent
                item={item}
                isActive={currentIndex === index}
                currentTheme={currentTheme}
              />
            </VStack>
          );
        }}
      />

      <HStack>
        {onboardingData.map((_, index) => (
          <VStack
            key={index}
            style={[styles.dot, currentIndex === index ? styles.activeDot : styles.inactiveDot]}
          />
        ))}
      </HStack>
      <Spacer height={15} />

      {currentIndex === onboardingData.length - 1 && (
        <Button
          style={[styles.getStartButton, { bottom: bottom }]}
          backgroundColor={currentTheme.colors.background}
          textStyle={{ color: currentTheme.colors.primary }}
          onPress={goToNext}
          translationKey={'begin'}
        />
      )}
    </Wrapper>
  );
};

const AnimatedTextContent: React.FC<{
  item: any;
  isActive: boolean;
  currentTheme: any;
}> = ({ item, isActive, currentTheme }) => {
  const titleAnim = useRef(new Animated.Value(0)).current;
  const subtitleAnim = useRef(new Animated.Value(0)).current;
  const descriptionAnim = useRef(new Animated.Value(0)).current;

  const styles = createStyles({ currentTheme });

  useEffect(() => {
    if (isActive) {
      titleAnim.setValue(0);
      subtitleAnim.setValue(0);
      descriptionAnim.setValue(0);

      Animated.sequence([
        Animated.timing(titleAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(subtitleAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(descriptionAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isActive]);

  const createTextAnimation = (animatedValue: Animated.Value) => ({
    opacity: animatedValue,
    transform: [
      {
        translateY: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [30, 0],
        }),
      },
    ],
  });

  return (
    <VStack style={styles.textContainer}>
      <AnimatedVStack style={createTextAnimation(titleAnim)}>
        <Text size="2xl" family="bold" color={currentTheme.colors.background}>
          {item.title}
        </Text>
      </AnimatedVStack>

      <Spacer height={5} />

      <AnimatedVStack style={createTextAnimation(subtitleAnim)}>
        <Text size="sm" family="regular" color={currentTheme.colors.background}>
          {item.subtitle}
        </Text>
      </AnimatedVStack>

      <Spacer height={15} />

      <AnimatedVStack style={createTextAnimation(descriptionAnim)}>
        <Text size="2xs" family="regular" color={currentTheme.colors.background}>
          {item.description}
        </Text>
      </AnimatedVStack>
    </VStack>
  );
};

const SlideInImage: React.FC<{
  source: any;
  style: any;
  isActive: boolean;
}> = ({ source, style, isActive }) => {
  const slideAnim = useRef(new Animated.Value(constant.screenWidth)).current;

  useEffect(() => {
    if (isActive) {
      slideAnim.setValue(-constant.screenWidth);

      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }).start();
    }
  }, [isActive]);

  return (
    <AnimatedVStack
      style={{
        transform: [{ translateX: slideAnim }],
      }}>
      <RNFastImage localSource={source} style={style} />
    </AnimatedVStack>
  );
};

const FloatingProfile: React.FC<{
  source: any;
  style: any;
  delay: number;
  index: number;
}> = ({ source, style, delay, index }) => {
  const floatAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0)).current;

  const { currentTheme } = useTheme();

  const styles = createStyles({ currentTheme });

  useEffect(() => {
    // Initial scale animation
    setTimeout(() => {
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 3,
        useNativeDriver: true,
      }).start();
    }, delay);

    // Floating animation
    const floatingAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ]),
    );

    setTimeout(() => {
      floatingAnimation.start();
    }, delay + 500);

    return () => floatingAnimation.stop();
  }, []);

  const translateY = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10],
  });

  const getHeartPosition = (index: number) => {
    switch (index) {
      case 0:
        return { bottom: -12, right: -12 };
      case 1:
        return { bottom: -12, left: -12 };
      case 2:
        return { bottom: -12, right: -12 };
      case 3:
        return { bottom: -12, left: -12 };
      case 4:
        return { bottom: -25, left: 5 };
      default:
        return { top: -12, right: -12 };
    }
  };

  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return 'heart-fill-2';
      case 1:
        return 'message-on-the-way';
      case 2:
        return 'heart-fill-2';
      case 3:
        return 'heart-fill-2';
      case 4:
        return 'message-on-the-way';
      default:
        return 'heart-fill-2';
    }
  };

  return (
    <AnimatedVStack
      style={[
        style,
        {
          transform: [{ translateY }, { scale: scaleAnim }],
        },
      ]}>
      <RNFastImage localSource={source} style={styles.profileImage} />

      <Text
        style={[styles.heartIconContainer, getHeartPosition(index)]}
        color={currentTheme.colors.white}
        family={'icon'}
        text={getIcon(index)}
        size="md"
      />
    </AnimatedVStack>
  );
};

const PulsingHeart: React.FC = () => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const { currentTheme } = useTheme();

  const styles = createStyles({ currentTheme });

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.3,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  return (
    <AnimatedVStack
      style={[
        styles.connectingHeart,
        {
          transform: [{ scale: pulseAnim }],
        },
      ]}>
      <RNFastImage localSource={onboard2} style={styles.connectingHeartText} />
    </AnimatedVStack>
  );
};

export default OnboardingScreen;
