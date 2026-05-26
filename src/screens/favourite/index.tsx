import { FlashList, FlashListRef } from '@shopify/flash-list';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LayoutChangeEvent, RefreshControl } from 'react-native';

import { UserData } from '$api//auth/models';
import DashBoard from '$api//dashboard';
import CommonHeader from '$components/header';
import MatchesView from '$components/matchesView';
import { renderEmpty } from '$components/noData';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';

import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

const Favourites = () => {
  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const appStyles = appStyle(currentTheme);

  const [itemHeight, setItemHeight] = useState(0);
  const [favouritesData, setFavouritesData] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRefresh, setIsRefresh] = useState<boolean>(false);

  const flashListRef = useRef<FlashListRef<any>>(null);

  useEffect(() => {
    if (itemHeight > 0 && flashListRef.current) {
      flashListRef.current.scrollToOffset({ offset: 0, animated: false });
    }
  }, [itemHeight]);

  useEffect(() => {
    getFavouritesList();
  }, []);

  const getFavouritesList = () => {
    setIsLoading(true);

    DashBoard.getFavouritesList()
      .then(response => {
        setFavouritesData([]);
        setFavouritesData(response.data);
        setIsLoading(false);
        setIsRefresh(false);
      })
      .catch(error => {
        showToast('error', error.data.message);
        setIsLoading(false);
        setIsRefresh(false);
      });
  };

  const onContainerLayout = (event: LayoutChangeEvent) => {
    const { height } = event.nativeEvent.layout;
    if (height > 0 && height !== itemHeight) {
      setItemHeight(height);
    }
  };

  return (
    <Wrapper justify="flex-start" backgroundColor={currentTheme.colors.background}>
      <CommonHeader title={t('settings.favorite')} showBack />
      <FlashList
        ref={flashListRef}
        onLayout={onContainerLayout}
        data={favouritesData}
        renderItem={({ item, index }) => {
          return (
            <MatchesView
              item={item}
              index={index}
              itemHeight={itemHeight}
              setData={setFavouritesData}
              screenType={'favourite'}
            />
          );
        }}
        refreshControl={
          <RefreshControl refreshing={isRefresh} onRefresh={() => getFavouritesList()} />
        }
        contentContainerStyle={appStyles.flexGrow}
        ListEmptyComponent={renderEmpty}
        keyExtractor={item => item.user_code}
        pagingEnabled={true}
        showsVerticalScrollIndicator={false}
        snapToInterval={itemHeight}
        snapToAlignment="start"
        decelerationRate="fast"
        disableIntervalMomentum={true}
        drawDistance={itemHeight * 2}
      />
    </Wrapper>
  );
};

export default Favourites;
