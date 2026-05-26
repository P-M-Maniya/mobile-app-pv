import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';

import HStack from '$components/stack/h-stack';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';

import { FilterOption } from '..';
import constant from '../../../shared/app-constant';
import { useTheme } from '../../../shared/provider';
import createStyles from '../styles';

const MatchComponent = () => {
  const { currentTheme } = useTheme();
  const styles = createStyles({ currentTheme });

  const [selectedOption, setSelectedOption] = useState('');

  const data = [
    { id: 'all', label: 'All Matches' },
    { id: 'newly', label: 'Newly Joined' },
    { id: 'viewed', label: 'Viewed By You' },
    { id: 'shortlisted', label: 'Shortlisted By You' },
    { id: 'sent', label: 'Sent Request' },
    { id: 'receive', label: 'Receive Request' },
    { id: 'accepted', label: 'Accepted Request' },
    { id: 'wishlist', label: 'Add To Wish List' },
  ];
  const renderOptionItem = (option: FilterOption, sectionId: string) => (
    <TouchableOpacity
      key={option.id}
      onPress={() => setSelectedOption(option.id)}
      style={[styles.optionItem, selectedOption === option.id && styles.optionItemActive]}>
      <HStack justify="space-between">
        <Text
          size="1xs"
          family={'semibold'}
          color={
            selectedOption === option.id ? currentTheme.colors.primary : currentTheme.colors.text
          }
          text={option.label}
        />
        {selectedOption === option.id && (
          <Text size="md" color={currentTheme.colors.primary} text={'large-tick'} family="icon" />
        )}
      </HStack>
    </TouchableOpacity>
  );

  return (
    <VStack style={{ minHeight: constant.screenHeight - 350 }} justify="flex-start">
      {data?.map(option => renderOptionItem(option, 'match'))}
    </VStack>
  );
};

export default MatchComponent;
