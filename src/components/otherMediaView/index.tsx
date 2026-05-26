import React, { useState } from 'react';
import { StyleProp } from 'react-native';
import { ImageStyle } from 'react-native-fast-image';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { scheduleOnRN } from 'react-native-worklets';

import { UserData } from '$api//auth/models.tsx';
import RNFastImage from '$components/FastImage';
import HStack from '$components/stack/h-stack';
import VStack from '$components/stack/v-stack';

import constant from '../../shared/app-constant';
import { useTheme } from '../../shared/provider';

const OtherMediaView = ({ item, style }: { item: UserData; style?: StyleProp<ImageStyle> }) => {
  const { currentTheme } = useTheme();
  const mediaConcat = [...(item?.document_profile ?? []), ...(item?.other_media ?? [])];

  const [itemWidth, setItemWidth] = useState(constant.screenWidth);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);

  const incrementIndex = () => {
    setCurrentMediaIndex(prev => Math.min(prev + 1, (mediaConcat?.length || 1) - 1));
  };

  const decrementIndex = () => {
    setCurrentMediaIndex(prev => Math.max(prev - 1, 0));
  };

  const handleTap = Gesture.Tap()
    .maxDuration(150)
    .maxDistance(10)
    .minPointers(1)
    .onEnd(event => {
      const tapX = event.absoluteX;
      if (tapX < itemWidth / 2) {
        scheduleOnRN(decrementIndex);
      } else {
        scheduleOnRN(incrementIndex);
      }
    });

  const otherMediaLength = mediaConcat ? mediaConcat.length : 0;

  return (
    <GestureDetector gesture={handleTap}>
      <VStack>
        <RNFastImage
          uri={mediaConcat?.[currentMediaIndex]?.file_url ?? item?.document_profile?.[0]?.file_url}
          style={style}
        />
        <HStack
          onLayout={event => setItemWidth(event.nativeEvent.layout.width)}
          justify={'space-between'}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 6,
          }}>
          {otherMediaLength > 1 &&
            mediaConcat.map((media, index) => (
              <VStack
                key={media.media_code}
                style={{
                  backgroundColor:
                    currentMediaIndex >= index
                      ? currentTheme.colors.secondary
                      : currentTheme.colors.border,
                  height: 2,
                  width: (itemWidth - otherMediaLength * 2) / otherMediaLength,
                  borderRadius: 2,
                }}
              />
            ))}
        </HStack>
      </VStack>
    </GestureDetector>
  );
};
export default OtherMediaView;
