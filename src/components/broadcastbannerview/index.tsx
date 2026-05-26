import React, { useEffect, useRef, useState } from 'react';
import { ViewToken, Animated, View } from 'react-native';

import { Admin } from '$api//admin';
import { BroadcastData } from '$api//admin/models';
import RNFastImage from '$components/FastImage';
import VStack from '$components/stack/v-stack';
import { showToast } from '$components/toast';

import constant from '../../shared/app-constant';
import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

import createStyles from './styles';

interface IProps {
  isNavigationDisabled?: boolean;
}

export interface FinalData {
  description: string;
  name: string;
  url: string;
}

const BroadcastBannerView: React.FC<IProps> = () => {
  const { currentTheme } = useTheme();
  const appStyles = appStyle();
  const styles = createStyles({ currentTheme });
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;

  const [broadcastData, setBroadcastData] = useState<FinalData[]>([]);

  useEffect(() => {
    getBroadcastList();
  }, []);

  const getBroadcastList = () => {
    Admin.getBroadcastList()
      .then(res => {
        const flattenedData = res.data
          .filter((i: { is_running: number }) => i.is_running == 1)
          .flatMap(
            (item: BroadcastData) =>
              item.broadcast_media &&
              item.broadcast_media.map(url => ({
                name: item.broadcast_title,
                url: url.file_url,
                description: item.broadcast_description,
              })),
          );

        setBroadcastData(flattenedData);
      })
      .catch(error => {
        showToast('error', error.data.message);
      });
  };

  const CARD_WIDTH = constant.screenWidth * 0.85;
  const SIDE_PADDING = (constant.screenWidth - CARD_WIDTH) / 2;

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0) {
      setActiveIndex(viewableItems[0].index || 0);
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50,
  }).current;

  return (
    <VStack style={styles.mainProfileView}>
      <Animated.FlatList
        horizontal
        data={broadcastData}
        renderItem={({ item, index }) => {
          const inputRange = [
            (index - 1) * CARD_WIDTH,
            index * CARD_WIDTH,
            (index + 1) * CARD_WIDTH,
          ];

          const scale = scrollX.interpolate({
            inputRange,
            outputRange: [0.88, 1, 0.88],
            extrapolate: 'clamp',
          });

          const overlayOpacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.5, 0, 0.5],
            extrapolate: 'clamp',
          });

          return (
            <View
              style={{
                width: CARD_WIDTH,
              }}>
              <Animated.View
                style={[
                  styles.cardContainer,
                  {
                    transform: [{ scale }],
                  },
                  appStyles.smallShadow,
                ]}>
                <RNFastImage uri={item?.url} style={styles.profileImage} resizeMode="cover" />
                <Animated.View
                  style={[
                    styles.overlay,
                    {
                      opacity: overlayOpacity,
                    },
                  ]}
                />
                {/* <LinearGradient
                  colors={currentTheme.colors.imageGradiant}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 3 }}
                  style={styles.gradient}>
                  <View style={styles.textContainer}>
                    <Text
                      text={item.name}
                      size="sm"
                      family="semibold"
                      color={currentTheme.colors.text}
                    />
                  </View>
                </LinearGradient> */}
              </Animated.View>
            </View>
          );
        }}
        keyExtractor={(item, index) => `${item?.url}-${index}`}
        showsHorizontalScrollIndicator={false}
        snapToInterval={CARD_WIDTH}
        snapToAlignment="start"
        decelerationRate="fast"
        contentContainerStyle={{
          paddingHorizontal: SIDE_PADDING,
        }}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
          useNativeDriver: true,
        })}
        scrollEventThrottle={16}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
      />
    </VStack>
  );
};

export default BroadcastBannerView;
