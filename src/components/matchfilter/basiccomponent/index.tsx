import React from 'react';
import { useTranslation } from 'react-i18next';

import CustomDropdown from '$components/dropdown';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import { masterStore } from '$zustand/master';

import { FilterComponentProps } from '..';
import constant from '../../../shared/app-constant';
import { dropDownValues } from '../../../shared/app-helper';
import { useTheme } from '../../../shared/provider';
import MultiSlider from '../../multislider/index';

const BasicComponent: React.FC<FilterComponentProps> = ({
  matchesFilterData,
  setMatchesFilterData,
}) => {
  const { currentTheme } = useTheme();
  const { t } = useTranslation();
  const { maritalStatusMasterData } = masterStore();

  const handleRangeChange = (values: number[]) => {
    setMatchesFilterData({ ...matchesFilterData, age: values });
  };

  return (
    <VStack style={{ minHeight: constant.screenHeight - 350 }} justify="flex-start">
      <VStack>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('basicDetails.fields.age') +
            ' : ' +
            `${matchesFilterData.age[0]}y` +
            ' - ' +
            `${matchesFilterData.age[1]}y`}
        </Text>

        <MultiSlider
          values={matchesFilterData.age}
          min={18}
          max={80}
          step={1}
          sliderLength={constant.screenWidth - 200}
          onValuesChange={handleRangeChange}
          selectedStyle={{ backgroundColor: currentTheme.colors.primary }}
          unselectedStyle={{ backgroundColor: currentTheme.colors.border }}
        />
      </VStack>
      <Spacer height={16} />
      <VStack>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('basicDetails.fields.marital_status_code')}
        </Text>
        <CustomDropdown
          isSingleChoice={true}
          placeholder={''}
          data={dropDownValues(
            maritalStatusMasterData,
            'marital_status_name',
            'marital_status_code',
          )}
          onSelectionChange={selected => {
            setMatchesFilterData({
              ...matchesFilterData,
              marital_status_code: selected.length > 0 ? selected[0] : '',
            });
          }}
          selectedValues={
            matchesFilterData.marital_status_code ? [matchesFilterData.marital_status_code] : []
          }
        />
      </VStack>
    </VStack>
  );
};

export default BasicComponent;
