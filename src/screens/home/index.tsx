import { useNavigation, useNavigationState } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, TouchableOpacity } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

import { UserData } from '$api//auth/models';
import DashBoard from '$api//dashboard';
import BroadcastBannerView from '$components/broadcastbannerview';
import DashboardCardsView from '$components/dashboardcard';
import CommonHeader from '$components/header';
import HStack from '$components/stack/h-stack';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';
import { userStore } from '$zustand/user';

import { screenConstant } from '../../navigation/utils';
import constant from '../../shared/app-constant';
import { useTheme } from '../../shared/provider';

import createStyles from './styles';

const Home = () => {
  const currentRouteName = useNavigationState(state => state?.routes[state?.index]?.name || '');

  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const styles = createStyles({ currentTheme });
  const navigation = useNavigation<any>();

  const { userData } = userStore();

  const [matchData, setMatchData] = useState<UserData[]>([]);
  const [favouritesData, setFavouritesData] = useState<UserData[]>([]);
  const [interestedInYouData, setInterestedInYouData] = useState<UserData[]>([]);
  const [interestedByMeData, setInterestedByMeData] = useState<UserData[]>([]);

  useEffect(() => {
    if (currentRouteName === screenConstant.Home && userData) {
      getInterestedInYouList();
      getInterestedByMeList();

      getUserAndList();
      getFavouritesList();
    }
  }, [currentRouteName, userData]);

  const getUserAndList = () => {
    if (userData) {
      DashBoard.getUserAndList(userData?.gender_code)
        .then(response => {
          setMatchData(response.data);
        })
        .catch(error => {
          showToast('error', error.data.message);
        });
    }
  };

  const getFavouritesList = () => {
    DashBoard.getFavouritesList()
      .then(response => {
        setFavouritesData(response.data);
      })
      .catch(error => {
        showToast('error', error.data.message);
      });
  };

  const getInterestedInYouList = () => {
    DashBoard.getInterestedList(true)
      .then(response => {
        setInterestedInYouData(response.data);
      })
      .catch(error => {
        showToast('error', error.data.message);
      });
  };

  const getInterestedByMeList = () => {
    DashBoard.getInterestedList(false)
      .then(response => {
        setInterestedByMeData(response.data);
      })
      .catch(error => {
        showToast('error', error.data.message);
      });
  };

  return (
    <Wrapper addBottom={false} backgroundColor={currentTheme.colors.background}>
      <CommonHeader
        title={t('home')}
        rightIcon={'bell'}
        onRightPress={() => navigation.navigate(screenConstant.BroadcastListForUser)}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <BroadcastBannerView />

        {matchData.length > 0 && (
          <VStack>
            <HStack justify="space-between" style={styles.cardView}>
              <Text
                size={'sm'}
                family={'bold'}
                color={currentTheme.colors.text}
                translationKey={'newMatches'}
              />

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate(screenConstant.Matches)}>
                <Text
                  size={'xxs'}
                  family={'bold'}
                  color={currentTheme.colors.primary}
                  translationKey={'viewAll'}
                />
              </TouchableOpacity>
            </HStack>
            <FlatList
              key={'matchData'}
              style={styles.contentContainer}
              horizontal
              showsHorizontalScrollIndicator={false}
              data={matchData.slice(0, 5)}
              renderItem={({ item, index }) => {
                return (
                  <DashboardCardsView
                    item={item}
                    index={index}
                    itemWidth={(constant.screenWidth - 48) / 2}
                    isShowInterested
                    setData={setMatchData}
                  />
                );
              }}
            />
          </VStack>
        )}

        {interestedInYouData.length > 0 && (
          <VStack>
            <HStack justify="space-between" style={styles.cardView}>
              <Text
                size={'sm'}
                family={'bold'}
                color={currentTheme.colors.text}
                translationKey={'interestedInYou'}
              />

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  navigation.navigate(screenConstant.Interested, { selectTab: 'interestedInYou' });
                }}>
                <Text
                  size={'xxs'}
                  family={'bold'}
                  color={currentTheme.colors.primary}
                  translationKey={'viewAll'}
                />
              </TouchableOpacity>
            </HStack>
            <FlatList
              key={'interestedInYouData'}
              style={styles.contentContainer}
              horizontal
              showsHorizontalScrollIndicator={false}
              data={interestedInYouData.slice(0, 5)}
              renderItem={({ item, index }) => {
                return (
                  <DashboardCardsView
                    item={item}
                    index={index}
                    itemWidth={(constant.screenWidth - 48) / 2}
                  />
                );
              }}
            />
          </VStack>
        )}

        {interestedByMeData.length > 0 && (
          <VStack>
            <HStack justify="space-between" style={styles.cardView}>
              <Text
                size={'sm'}
                family={'bold'}
                color={currentTheme.colors.text}
                translationKey={'interestedByMe'}
              />

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  navigation.navigate(screenConstant.Interested, { selectTab: 'interestedByMe' });
                }}>
                <Text
                  size={'xxs'}
                  family={'bold'}
                  color={currentTheme.colors.primary}
                  translationKey={'viewAll'}
                />
              </TouchableOpacity>
            </HStack>
            <FlatList
              key={'interestedByMeData'}
              style={styles.contentContainer}
              horizontal
              showsHorizontalScrollIndicator={false}
              data={interestedByMeData.slice(0, 5)}
              renderItem={({ item, index }) => {
                return (
                  <DashboardCardsView
                    item={item}
                    index={index}
                    itemWidth={(constant.screenWidth - 48) / 2}
                  />
                );
              }}
            />
          </VStack>
        )}

        {favouritesData.length > 0 && (
          <VStack>
            <HStack justify="space-between" style={styles.cardView}>
              <Text
                size={'sm'}
                family={'bold'}
                color={currentTheme.colors.text}
                translationKey={'settings.favorite'}
              />

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate(screenConstant.Favourites)}>
                <Text
                  size={'xxs'}
                  family={'bold'}
                  color={currentTheme.colors.primary}
                  translationKey={'viewAll'}
                />
              </TouchableOpacity>
            </HStack>
            <FlatList
              key={'favouritesData'}
              style={styles.contentContainer}
              horizontal
              showsHorizontalScrollIndicator={false}
              data={favouritesData.slice(0, 5)}
              renderItem={({ item, index }) => {
                return (
                  <DashboardCardsView
                    item={item}
                    index={index}
                    itemWidth={(constant.screenWidth - 48) / 2}
                  />
                );
              }}
            />
          </VStack>
        )}
      </ScrollView>
    </Wrapper>
  );
};

export default Home;
