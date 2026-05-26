import { FlashList } from '@shopify/flash-list';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { RefreshControl, TouchableOpacity } from 'react-native';

import { Admin } from '$api//admin';
import { BroadcastData } from '$api//admin/models';
import RNFastImage from '$components/FastImage';
import CommonHeader from '$components/header';
import Loader from '$components/loader';
import { renderEmpty } from '$components/noData';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';
import { userStore } from '$zustand/user';

import constant from '../../../shared/app-constant';
import { onAlert } from '../../../shared/app-helper';
import appStyle from '../../../shared/app-style';
import { useTheme } from '../../../shared/provider';

import createStyles from './styles';

interface IProps {
  hideHeader?: boolean;
}

const BroadcastListForUser: React.FC<IProps> = ({ hideHeader = false }) => {
  const { currentTheme } = useTheme();
  const appStyles = appStyle();
  const { t } = useTranslation();
  const { userData } = userStore();
  const styles = createStyles({ currentTheme });
  const [broadcastData, setBroadcastData] = useState<BroadcastData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRefresh, setIsRefresh] = useState<boolean>(false);

  useEffect(() => {
    getBroadcastList();
  }, []);

  const getBroadcastList = () => {
    setIsLoading(true);
    Admin.getBroadcastList()
      .then(res => {
        setBroadcastData(res.data);
        setIsLoading(false);
        setIsRefresh(false);
      })
      .catch(error => {
        showToast('error', error.data.message);
        setIsLoading(false);
        setIsRefresh(false);
      });
  };

  const deleteBroadcast = (item: BroadcastData) => {
    onAlert(
      t('broadcast.deleteBroadcast'),
      t('broadcast.deleteBroadcastConfirmation'),
      [
        {
          text: t('cancel'),
          style: 'cancel',
        },
        {
          text: t('delete'),
          style: 'destructive',
          onPress: () => {
            setIsLoading(true);
            Admin.broadcastDelete(item.broadcast_code)
              .then(() => {
                showToast('success', t('broadcast.deleteBroadcastSuccess'));
                getBroadcastList();
              })
              .catch(error => {
                setIsLoading(false);
                showToast('error', error.data.message);
              });
          },
        },
      ],
      { cancelable: true },
    );
  };

  const [mediaIndices, setMediaIndices] = useState<{ [key: string]: number }>({});

  const renderItem = (item1: BroadcastData, index: number) => {
    const currentMediaIndex = mediaIndices[item1.broadcast_title] || 0;
    const itemWidth = constant.screenWidth - 32;
    const otherMediaLength = item1?.broadcast_media?.length;

    const handleScroll = (event: any) => {
      const offsetX = event.nativeEvent.contentOffset.x;
      const index = Math.round(offsetX / itemWidth);
      setMediaIndices(prev => ({ ...prev, [item1.broadcast_title]: index }));
    };

    return (
      <VStack style={[appStyles.mediumShadow, styles.cardContainer]}>
        <HStack justify="space-between">
          <Text
            textVariant={'subtitle'}
            text={item1.broadcast_title}
            color={currentTheme.colors.text}
            style={styles.titleText}
          />
          {constant.isAdmin(userData.user_category_name) && (
            <TouchableOpacity
              onPress={() => {
                deleteBroadcast(item1);
              }}
              activeOpacity={0.7}>
              <Text
                style={styles.titleText}
                family="icon"
                size="md"
                text="trash-bin-empty"
                color={currentTheme.colors.primary}
              />
            </TouchableOpacity>
          )}
        </HStack>
        <Text
          textVariant={'caption'}
          text={item1.broadcast_description}
          color={currentTheme.colors.text}
          style={styles.descriptionText}
        />
        <Spacer height={16} />

        <>
          <FlashList
            showsHorizontalScrollIndicator={false}
            horizontal
            data={item1?.broadcast_media}
            renderItem={({ item }) => {
              return <RNFastImage uri={item.file_url} style={styles.profileImage} />;
            }}
            keyExtractor={item => item.media_code.toString()}
            pagingEnabled={true}
            showsVerticalScrollIndicator={false}
            snapToAlignment="start"
            decelerationRate="fast"
            disableIntervalMomentum={true}
            onScroll={handleScroll}
            scrollEventThrottle={16}
            snapToInterval={itemWidth}
            drawDistance={itemWidth * 2}
          />
          <HStack align="flex-end" justify={'center'} style={styles.paginationContainer}>
            {item1?.broadcast_media?.length > 1 &&
              item1?.broadcast_media?.map((media, index) => (
                <VStack
                  key={media.media_code}
                  style={[
                    styles.dotIndicator,
                    currentMediaIndex >= index ? styles.dotActive : styles.dotInactive,
                  ]}
                />
              ))}
          </HStack>
        </>
      </VStack>
    );
  };

  const manageLoader = () => {
    if (isLoading && !isRefresh) {
      return <Loader />;
    }

    return null;
  };

  return (
    <Wrapper
      addBottom={!hideHeader}
      addTop={!hideHeader}
      justify="flex-start"
      backgroundColor={currentTheme.colors.background}>
      {!hideHeader && <CommonHeader showBack title="Broadcast List" />}
      {manageLoader() ?? (
        <FlashList
          contentContainerStyle={{ flexGrow: 1 }}
          data={broadcastData}
          renderItem={({ item, index }) => renderItem(item, index)}
          keyExtractor={item => item.broadcast_code.toString()}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={isRefresh} onRefresh={() => getBroadcastList()} />
          }
          ListEmptyComponent={renderEmpty}
        />
      )}
    </Wrapper>
  );
};

export default BroadcastListForUser;
