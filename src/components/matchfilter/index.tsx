import React, { useRef, useState, useCallback, useMemo } from 'react';
import {
  ScrollView,
  TouchableOpacity,
  NativeScrollEvent,
  NativeSyntheticEvent,
  LayoutChangeEvent,
  View,
} from 'react-native';

import { MatchesFilterData } from '$api//auth/models';
import BottomSheet from '$components/bottomsheet';
import Button from '$components/button';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';

import { useTheme } from '../../shared/provider';

import BasicComponent from './basiccomponent';
import LocationComponent from './locationcomponent';
import PersonalComponent from './personalcomponent';
import ProfessionalComponent from './professionalcomponent';
import ReligiousComponent from './religiouscomponent';
import createStyles from './styles';

export interface FilterOption {
  id: string;
  label: string;
}

interface FilterSection {
  id: string;
  title: string;
  icon: string;
  content: React.ComponentType<FilterComponentProps>;
  options?: FilterOption[];
  hasAgeSlider?: boolean;
}

export interface FilterComponentProps {
  matchesFilterData: MatchesFilterData;
  setMatchesFilterData: React.Dispatch<React.SetStateAction<MatchesFilterData>>;
}

interface FilterBottomSheetProps extends FilterComponentProps {
  isVisible: boolean;
  onClose: () => void;
  onApply: (matchesFilterData: MatchesFilterData) => object;
  onReset: () => void;
}

const FilterBottomSheet: React.FC<FilterBottomSheetProps> = ({
  isVisible,
  onClose,
  onApply,
  onReset,
  matchesFilterData,
  setMatchesFilterData,
}) => {
  const { currentTheme } = useTheme();

  const styles = createStyles({ currentTheme });
  const [selectedTab, setSelectedTab] = useState('basic');

  const contentScrollRef = useRef<ScrollView>(null);
  const tabScrollRef = useRef<ScrollView>(null);
  const sectionLayoutsRef = useRef<{ [key: string]: number }>({});
  const tabLayoutsRef = useRef<{ [key: string]: { x: number; width: number } }>({});
  const isScrollingProgrammatically = useRef(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lastScrollY = useRef(0);

  const filterSections = useMemo<FilterSection[]>(
    () => [
      // {
      //   id: 'match',
      //   title: 'Match',
      //   icon: '♥',
      //   content: MatchComponent,
      //   options: [],
      // },
      {
        id: 'basic',
        title: 'Basic',
        content: BasicComponent,
        icon: 'basic-details-1',
        hasAgeSlider: true,
      },
      {
        id: 'religious',
        title: 'Religious',
        content: ReligiousComponent,
        icon: 'religious-details-1',
        options: [],
      },
      {
        id: 'personal',
        title: 'Personal',
        content: PersonalComponent,
        icon: 'personal-details',
        options: [],
      },
      {
        id: 'professional',
        title: 'Professional',
        content: ProfessionalComponent,
        icon: 'professional-details',
        options: [],
      },
      {
        id: 'other',
        title: 'Other',
        content: LocationComponent,
        icon: 'other-info',
        options: [],
      },
    ],
    [],
  );

  const scrollTabIntoView = useCallback((sectionId: string) => {
    const tabLayout = tabLayoutsRef.current[sectionId];
    if (tabLayout && tabScrollRef.current) {
      const scrollToX = Math.max(0, tabLayout.x - 20);
      tabScrollRef.current.scrollTo({ x: scrollToX, animated: true });
    }
  }, []);

  const handleTabPress = useCallback(
    (sectionId: string) => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      isScrollingProgrammatically.current = true;
      setSelectedTab(sectionId);

      scrollTabIntoView(sectionId);

      const yOffset = sectionLayoutsRef.current[sectionId] || 0;
      contentScrollRef.current?.scrollTo({ y: yOffset, animated: true });

      scrollTimeoutRef.current = setTimeout(() => {
        isScrollingProgrammatically.current = false;
        scrollTimeoutRef.current = null;
      }, 800);
    },
    [scrollTabIntoView],
  );

  const handleContentScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (isScrollingProgrammatically.current) return;

      const scrollY = event.nativeEvent.contentOffset.y;

      if (Math.abs(scrollY - lastScrollY.current) < 10) return;
      lastScrollY.current = scrollY;

      let currentSection = filterSections[0].id;
      const threshold = 50;

      for (let i = filterSections.length - 1; i >= 0; i--) {
        const section = filterSections[i];
        const sectionY = sectionLayoutsRef.current[section.id];

        if (sectionY !== undefined && scrollY >= sectionY - threshold) {
          currentSection = section.id;
          break;
        }
      }

      if (currentSection !== selectedTab) {
        setSelectedTab(currentSection);
        scrollTabIntoView(currentSection);
      }
    },
    [selectedTab, filterSections, scrollTabIntoView],
  );

  const handleSectionLayout = useCallback((sectionId: string, y: number) => {
    sectionLayoutsRef.current[sectionId] = y;
  }, []);

  const handleTabLayout = useCallback((sectionId: string, event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    tabLayoutsRef.current[sectionId] = { x, width };
  }, []);

  const renderTabItem = (section: FilterSection) => (
    <VStack key={section.id}>
      <TouchableOpacity
        key={section.id}
        onLayout={event => handleTabLayout(section.id, event)}
        onPress={() => handleTabPress(section.id)}
        style={[styles.tabItem, selectedTab === section.id && styles.tabItemActive]}
        activeOpacity={0.7}>
        <VStack align="center">
          <Text
            size="1md"
            text={section.icon}
            family="icon"
            color={
              selectedTab === section.id ? currentTheme.colors.primary : currentTheme.colors.text
            }
          />
          <Spacer height={4} />
          <Text
            size="xs"
            family={'semibold'}
            color={
              selectedTab === section.id ? currentTheme.colors.primary : currentTheme.colors.text
            }
            textAlign="center"
            text={section.title}
          />
        </VStack>
      </TouchableOpacity>

      {selectedTab === section.id && (
        <View
          style={{
            backgroundColor: currentTheme.colors.primary,
            width: 2,
            height: '100%',
            position: 'absolute',
            right: 0,
            zIndex: 999,
          }}
        />
      )}
    </VStack>
  );

  const renderSection = (section: FilterSection, index: number) => {
    const SectionComponent = section.content;

    return (
      <VStack
        key={section.id}
        onLayout={event => {
          const layout = event.nativeEvent.layout;
          handleSectionLayout(section.id, layout.y);
        }}>
        <Text
          size="md"
          family="semibold"
          color={currentTheme.colors.primary}
          text={`${section.title} Preferences`}
        />
        <Spacer height={10} />
        {SectionComponent && (
          <SectionComponent
            matchesFilterData={matchesFilterData}
            setMatchesFilterData={setMatchesFilterData}
          />
        )}
        {index < filterSections.length - 1 && <Spacer height={16} />}
      </VStack>
    );
  };

  return (
    <BottomSheet
      isVisible={isVisible}
      onClose={onClose}
      containerStyle={styles.bottomSheetContainer}>
      <HStack style={styles.header} justify="space-between">
        <Text
          size="1md"
          family="bold"
          color={currentTheme.colors.primary}
          translationKey={'filters'}
        />
        <TouchableOpacity onPress={onClose} activeOpacity={0.7}>
          <Text size={'2md'} family={'icon'} color={currentTheme.colors.text} text={'close'} />
        </TouchableOpacity>
      </HStack>

      <HStack style={styles.content} align="flex-start">
        <VStack style={styles.sidebar}>
          <ScrollView ref={tabScrollRef} showsVerticalScrollIndicator={false} bounces={false}>
            {filterSections.map(renderTabItem)}
          </ScrollView>
        </VStack>

        <VStack style={styles.contentArea}>
          <ScrollView
            ref={contentScrollRef}
            showsVerticalScrollIndicator={false}
            onScroll={handleContentScroll}
            scrollEventThrottle={16}
            bounces={true}
            contentContainerStyle={styles.contentScrollContainer}
            pagingEnabled={true}>
            {filterSections.map(renderSection)}
          </ScrollView>
        </VStack>
      </HStack>

      <HStack>
        <Button
          translationKey={'reset'}
          textStyle={{ color: currentTheme.colors.primary }}
          style={{
            flex: 1,
            backgroundColor: currentTheme.colors.background,
            borderWidth: 1,
            borderColor: currentTheme.colors.primary,
          }}
          onPress={() => {
            setMatchesFilterData({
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
            });

            setSelectedTab('basic');

            onReset();
          }}
        />

        <Spacer width={10} />

        <Button
          translationKey={'apply'}
          style={{ flex: 3 }}
          onPress={() => {
            setSelectedTab('basic');
            onApply(matchesFilterData);
          }}
        />
      </HStack>
    </BottomSheet>
  );
};

export default FilterBottomSheet;
