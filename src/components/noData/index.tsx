import React from 'react';

import VStack from '$components/stack/v-stack';
import Text from '$components/text';

import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

const NoData = () => {
  const { currentTheme } = useTheme();
  const appStyles = appStyle(currentTheme);

  return (
    <VStack align={'center'} style={appStyles.fullScreen}>
      <Text
        textVariant={'caption-bold'}
        color={currentTheme.colors.text}
        translationKey={'noDataFound'}
      />
    </VStack>
  );
};

export const renderEmpty = () => {
  return <NoData />;
};
