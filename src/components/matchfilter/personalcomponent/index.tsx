import React from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity } from 'react-native';

import CustomDropdown from '$components/dropdown';
import MultiSlider from '$components/multislider';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import { masterStore } from '$zustand/master';

import { FilterComponentProps } from '..';
import constant from '../../../shared/app-constant';
import { dropDownValues, masterCodeToName } from '../../../shared/app-helper';
import { useTheme } from '../../../shared/provider';

const PersonalComponent: React.FC<FilterComponentProps> = ({
  matchesFilterData,
  setMatchesFilterData,
}) => {
  const { currentTheme } = useTheme();
  const { t } = useTranslation();
  const { heightMasterData, financialClassMasterData, familyTypeMasterData, weightMasterData } =
    masterStore();

  const heightData = dropDownValues(heightMasterData, 'height_ft', 'height_code');

  const handleRangeChange = (values: number[]) => {
    const valueOne = masterCodeToName(weightMasterData, 'weight_kg', values[0])?.weight_code;
    const valueTwo = masterCodeToName(weightMasterData, 'weight_kg', values[1])?.weight_code;

    setMatchesFilterData({
      ...matchesFilterData,
      weight_value: values,
      weight_code: [valueOne.toString(), valueTwo.toString()],
    });
  };

  return (
    <VStack style={{ minHeight: constant.screenHeight - 350 }} justify="flex-start">
      <VStack>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('personalDetails.fields.height_code')}
        </Text>
        <HStack style={{}}>
          <VStack style={{ flex: 1 }}>
            <CustomDropdown
              isSingleChoice={true}
              placeholder={'Min.'}
              data={heightData}
              onSelectionChange={selected => {
                const newMinHeight = selected.length > 0 ? selected[0] : '';
                const currentMaxHeight = matchesFilterData.height_code[1];

                let newMaxHeight = currentMaxHeight;
                if (
                  newMinHeight &&
                  (!currentMaxHeight || parseInt(currentMaxHeight) < parseInt(newMinHeight))
                ) {
                  const minIndex = heightData.findIndex(
                    item => item.value === parseInt(newMinHeight),
                  );
                  newMaxHeight =
                    minIndex + 1 < heightData.length
                      ? heightData[minIndex + 1].value
                      : newMinHeight;
                }

                setMatchesFilterData({
                  ...matchesFilterData,
                  height_code: [newMinHeight, ''],
                });
              }}
              selectedValues={
                matchesFilterData.height_code[0] ? [matchesFilterData.height_code[0]] : []
              }
            />
          </VStack>
          <Spacer width={8} />
          <VStack style={{ flex: 1 }}>
            <CustomDropdown
              isSingleChoice={true}
              placeholder={'Max.'}
              data={heightData.filter(item => {
                const minHeight = matchesFilterData.height_code[0];
                return !minHeight || parseInt(item.value) > parseInt(minHeight);
              })}
              onSelectionChange={selected => {
                setMatchesFilterData({
                  ...matchesFilterData,
                  height_code: [
                    matchesFilterData.height_code[0],
                    selected.length > 0 ? selected[0] : '',
                  ],
                });
              }}
              selectedValues={
                matchesFilterData.height_code[1] ? [matchesFilterData.height_code[1]] : []
              }
            />
          </VStack>
        </HStack>
      </VStack>

      <Spacer height={16} />
      <VStack>
        <HStack justify="space-between">
          <Text textVariant="subtitle" color={currentTheme.colors.text}>
            {t('personalDetails.fields.weight_code') +
              ' : ' +
              `${matchesFilterData.weight_value[0]}kg` +
              ' - ' +
              `${matchesFilterData.weight_value[1]}kg`}
          </Text>
        </HStack>

        <MultiSlider
          values={matchesFilterData.weight_value}
          min={35}
          max={150}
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
          {t('personalDetails.fields.financial_class_code')}
        </Text>
        <CustomDropdown
          isSingleChoice={true}
          placeholder={''}
          data={dropDownValues(
            financialClassMasterData,
            'financial_class_name',
            'financial_class_code',
          )}
          onSelectionChange={selected => {
            setMatchesFilterData({
              ...matchesFilterData,
              financial_class_code: selected.length > 0 ? selected[0] : '',
            });
          }}
          selectedValues={
            matchesFilterData.financial_class_code ? [matchesFilterData.financial_class_code] : []
          }
        />
      </VStack>
      <Spacer height={16} />
      <VStack>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('personalDetails.fields.family_type_code')}
        </Text>
        <CustomDropdown
          isSingleChoice={true}
          placeholder={''}
          data={dropDownValues(familyTypeMasterData, 'family_type_name', 'family_type_code')}
          onSelectionChange={selected => {
            setMatchesFilterData({
              ...matchesFilterData,
              family_type_code: selected.length > 0 ? selected[0] : '',
            });
          }}
          selectedValues={
            matchesFilterData.family_type_code ? [matchesFilterData.family_type_code] : []
          }
        />
      </VStack>
      <Spacer height={16} />

      <TouchableOpacity
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
        onPress={() =>
          setMatchesFilterData({ ...matchesFilterData, disability: !matchesFilterData.disability })
        }>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('personalDetails.fields.disability')}
        </Text>
        <Text
          color={currentTheme.colors.primary}
          family={'icon'}
          text={matchesFilterData.disability ? 'checkbox-checked' : 'checkbox'}
          size="md"
        />
      </TouchableOpacity>
    </VStack>
  );
};
export default PersonalComponent;
