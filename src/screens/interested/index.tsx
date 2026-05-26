import { useNavigationState } from '@react-navigation/native';
import { FlashList, FlashListRef } from '@shopify/flash-list';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LayoutChangeEvent, RefreshControl, TouchableOpacity } from 'react-native';

import { UserData } from '$api//auth/models';
import DashBoard from '$api//dashboard';
import CommonHeader from '$components/header';
import MatchesView from '$components/matchesView';
import { renderEmpty } from '$components/noData';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import Text from '$components/text';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';

import { screenConstant } from '../../navigation/utils.ts';
import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

import createStyles from './styles';

type TabType = 'interestedInYou' | 'interestedByMe';

interface InterestedProps {
  route: { params?: { selectTab?: TabType } };
}

const Interested = ({ route }: InterestedProps) => {
  const { selectTab = 'interestedInYou' } = route.params || {};

  const currentRouteName = useNavigationState(state => state?.routes[state?.index]?.name || '');

  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const appStyles = appStyle();

  const [itemHeight, setItemHeight] = useState(0);
  const [interestedData, setInterestedData] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRefresh, setIsRefresh] = useState<boolean>(false);
  const [selectedTab, setSelectedTab] = useState<TabType>(selectTab);

  const flashListRef = useRef<FlashListRef<any>>(null);

  useEffect(() => {
    if (currentRouteName === screenConstant.Interested) {
      refreshPage();
    }
  }, [currentRouteName]);

  const refreshPage = () => {
    handleTabPress(selectTab);
    getInterestedList(selectedTab === 'interestedInYou');
  };

  useEffect(() => {
    if (itemHeight > 0 && flashListRef.current) {
      flashListRef.current.scrollToOffset({ offset: 0, animated: false });
    }
  }, [itemHeight]);

  const getInterestedList = (inYou: boolean) => {
    setIsLoading(true);

    DashBoard.getInterestedList(inYou)
      .then(response => {
        setInterestedData(response.data);
        setIsLoading(false);
        setIsRefresh(false);
      })
      .catch(error => {
        showToast('error', error.data.message);
        setIsLoading(false);
        setIsRefresh(false);
      });
  };

  const handleTabPress = (tab: TabType) => {
    setSelectedTab(tab);
    getInterestedList(tab === 'interestedInYou');
  };

  const handleRefresh = () => {
    setIsRefresh(true);
    getInterestedList(selectedTab === 'interestedInYou');
  };

  const onContainerLayout = (event: LayoutChangeEvent) => {
    const { height } = event.nativeEvent.layout;
    if (height > 0 && height !== itemHeight) {
      setItemHeight(height);
    }
  };

  const isInterestedInYouActive = selectedTab === 'interestedInYou';
  const isInterestedByMeActive = selectedTab === 'interestedByMe';

  const styles = createStyles({ currentTheme, isInterestedInYouActive, isInterestedByMeActive });

  return (
    <Wrapper
      justify="flex-start"
      backgroundColor={currentTheme.colors.background}
      addBottom={false}>
      <CommonHeader title={t('interested')} />
      <Spacer height={16} />
      <HStack style={appStyles.paddingHorizontal}>
        <TouchableOpacity
          disabled={isInterestedInYouActive}
          activeOpacity={0.7}
          onPress={() => handleTabPress('interestedInYou')}
          style={[appStyles.fullScreen, styles.inYouTab]}>
          <Text
            size={'xs'}
            family={'bold'}
            color={
              isInterestedInYouActive ? currentTheme.colors.background : currentTheme.colors.text
            }
            translationKey={'interestedInYou'}
          />
        </TouchableOpacity>
        <TouchableOpacity
          disabled={isInterestedByMeActive}
          activeOpacity={0.7}
          onPress={() => handleTabPress('interestedByMe')}
          style={[appStyles.fullScreen, styles.byMeTab]}>
          <Text
            size={'xs'}
            family={'bold'}
            color={
              isInterestedByMeActive ? currentTheme.colors.background : currentTheme.colors.text
            }
            translationKey={'interestedByMe'}
          />
        </TouchableOpacity>
      </HStack>
      <Spacer height={16} />

      <FlashList
        key={selectedTab}
        ref={flashListRef}
        onLayout={onContainerLayout}
        data={interestedData}
        renderItem={({ item, index }) => {
          return (
            <MatchesView
              item={item}
              index={index}
              itemHeight={itemHeight}
              setData={setInterestedData}
              screenType="interested"
              selectedInterestedTab={selectedTab}
            />
          );
        }}
        refreshControl={<RefreshControl refreshing={isRefresh} onRefresh={handleRefresh} />}
        contentContainerStyle={appStyles.flexGrow}
        ListEmptyComponent={renderEmpty}
        keyExtractor={(_, index) => index.toString()}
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

export default Interested;
