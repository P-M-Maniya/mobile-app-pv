import { useNavigationState } from '@react-navigation/native';
import { FlashList, FlashListRef } from '@shopify/flash-list';
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, RefreshControl, TouchableOpacity } from 'react-native';
import { LayoutChangeEvent } from 'react-native/Libraries/Types/CoreEventTypes';

import { MatchesFilterData, UserData } from '$api//auth/models.tsx';
import DashBoard from '$api//dashboard';
import CommonHeader from '$components/header';
import Loader from '$components/loader';
import MatchesView from '$components/matchesView';
import FilterBottomSheet from '$components/matchfilter';
import { renderEmpty } from '$components/noData';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import { showToast } from '$components/toast';
import Wrapper from '$components/wrapper';
import { userStore } from '$zustand/user';

import { screenConstant } from '../../navigation/utils.ts';
import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

const Matches = () => {
  const currentRouteName = useNavigationState(state => state?.routes[state?.index]?.name || '');

  const { t } = useTranslation();
  const { currentTheme } = useTheme();
  const appStyles = appStyle(currentTheme);

  const { userData } = userStore();
  const filterSelection = ['All Matches'];
  const [itemHeight, setItemHeight] = useState(0);
  const [matchData, setMatchData] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRefresh, setIsRefresh] = useState<boolean>(false);
  const [showFilter, setShowFilter] = useState(false);
  const [filterCount, setFilterCount] = useState(0);

  const defaultFilterData: MatchesFilterData = {
    age: [18, 80],
    marital_status_code: '',
    religion_code: '',
    cast_code: '',
    mother_tongue_code: '',
    dosh: false,
    height_code: ['', ''],
    weight_value: [35, 150],
    weight_code: ['', ''],
    disability: false,
    financial_class_code: '',
    family_type_code: '',
    annual_income: '',
    employment_sector_code: '',
    highest_education_code: '',
    additional_degree_code: '',
    in_srk: false,
    user_hobby: [],
    city: '',
    state: '',
  };

  const [matchesFilterData, setMatchesFilterData] = useState<MatchesFilterData>(defaultFilterData);

  const flashListRef = useRef<FlashListRef<any>>(null);

  const getAppliedFilterCount = (filters: MatchesFilterData): number => {
    let count = 0;

    if (filters.age[0] !== defaultFilterData.age[0] || filters.age[1] !== defaultFilterData.age[1])
      count++;
    if (filters.marital_status_code) count++;
    if (filters.religion_code) count++;
    if (filters.cast_code) count++;
    if (filters.mother_tongue_code) count++;
    if (filters.dosh) count++;
    if (filters.height_code[0] || filters.height_code[1]) count++;
    if (
      filters.weight_value[0] !== defaultFilterData.weight_value[0] ||
      filters.weight_value[1] !== defaultFilterData.weight_value[1]
    )
      count++;
    if (filters.disability) count++;
    if (filters.financial_class_code) count++;
    if (filters.family_type_code) count++;
    if (filters.annual_income) count++;
    if (filters.employment_sector_code) count++;
    if (filters.highest_education_code) count++;
    if (filters.additional_degree_code) count++;
    if (filters.in_srk) count++;
    if (filters.user_hobby.length > 0) count++;
    if (filters.city) count++;
    if (filters.state) count++;

    return count;
  };

  useEffect(() => {
    if (currentRouteName === screenConstant.Matches) {
      refreshPage();
    }
  }, [currentRouteName]);

  const refreshPage = () => {
    getUserAndList();
  };

  useEffect(() => {
    if (itemHeight > 0 && flashListRef.current) {
      flashListRef.current.scrollToOffset({ offset: 0, animated: false });
    }
  }, [itemHeight]);

  const getUserAndList = ({
    _isRefresh = false,
    isFilter = filterCount > 0,
    _matchesFilterData = matchesFilterData,
  }: {
    _isRefresh?: boolean;
    isFilter?: boolean;
    _matchesFilterData?: MatchesFilterData;
  } = {}) => {
    setIsLoading(true);

    if (_isRefresh) {
      setIsRefresh(true);
    }

    DashBoard.getUserAndList(userData.gender_code, _matchesFilterData, isFilter)
      .then(response => {
        setMatchData([]);
        setMatchData(response.data);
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

  const manageLoader = () => {
    if (isLoading && !isRefresh) {
      return <Loader />;
    }

    return null;
  };

  return (
    <Wrapper
      addBottom={false}
      justify="flex-start"
      backgroundColor={currentTheme.colors.background}>
      <CommonHeader title={t('matches')} />
      <Spacer height={8} />

      <HStack>
        <Spacer width={16} />
        <TouchableOpacity onPress={() => setShowFilter(true)} activeOpacity={0.7}>
          <Text
            family={'icon'}
            size={'2md'}
            color={filterCount > 0 ? currentTheme.colors.primary : currentTheme.colors.text}
            text={'filter'}
          />
          {filterCount > 0 && (
            <VStack
              style={{
                position: 'absolute',
                top: -5,
                right: -5,
                backgroundColor: currentTheme.colors.primary,
                borderRadius: 10,
                height: 20,
                width: 20,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Text size="xxs" color={currentTheme.colors.textWhite}>
                {filterCount}
              </Text>
            </VStack>
          )}
        </TouchableOpacity>
        <Spacer width={8} />
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={filterSelection}
          keyExtractor={(item, index) => `filter-${index}`}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={{
                marginRight: 8,
                padding: 8,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: currentTheme.colors.primary,
              }}>
              <Text size="1xs" text={item} color={currentTheme.colors.primary} />
            </TouchableOpacity>
          )}
        />
      </HStack>

      <Spacer height={10} />
      {manageLoader() ?? (
        <FlashList
          key={'matchData'}
          ref={flashListRef}
          onLayout={onContainerLayout}
          data={matchData}
          renderItem={({ item, index }) => {
            return (
              <MatchesView
                item={item}
                index={index}
                itemHeight={itemHeight}
                setData={setMatchData}
              />
            );
          }}
          refreshControl={
            <RefreshControl
              refreshing={isRefresh}
              onRefresh={() => getUserAndList({ _isRefresh: true })}
            />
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
      )}

      <FilterBottomSheet
        matchesFilterData={matchesFilterData}
        setMatchesFilterData={setMatchesFilterData}
        onReset={() => {
          setShowFilter(false);
          setFilterCount(0);
          setTimeout(() => {
            getUserAndList({
              isFilter: false,
              _matchesFilterData: defaultFilterData,
            });
          }, 500);
        }}
        isVisible={showFilter}
        onClose={() => setShowFilter(false)}
        onApply={async () => {
          setShowFilter(false);
          const appliedFilterCount = getAppliedFilterCount(matchesFilterData);
          setFilterCount(appliedFilterCount);
          setTimeout(() => {
            getUserAndList({
              isFilter: appliedFilterCount > 0,
              _matchesFilterData: matchesFilterData,
            });
          }, 500);
        }}
      />
    </Wrapper>
  );
};

export default Matches;
