import React from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity } from 'react-native';

import CustomDropdown from '$components/dropdown';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import { masterStore } from '$zustand/master';

import { FilterComponentProps } from '..';
import constant from '../../../shared/app-constant';
import { dropDownValues } from '../../../shared/app-helper';
import { useTheme } from '../../../shared/provider';

const ProfessionalComponent: React.FC<FilterComponentProps> = ({
  matchesFilterData,
  setMatchesFilterData,
}) => {
  const { currentTheme } = useTheme();
  const { t } = useTranslation();
  const { employmentSectorMasterData, highestEducationMasterData } = masterStore();

  const AnnualIncomeData = [
    { id: 1, label: '0-2 Lac', value: '0-200000' },
    { id: 2, label: '2-5 Lac', value: '200001-500000' },
    { id: 3, label: '5-10 Lac', value: '500001-1000000' },
    { id: 4, label: '10-15 Lac', value: '1000001-1500000' },
    { id: 5, label: '15-20 Lac', value: '1500001-2000000' },
    { id: 6, label: '20-30 Lac', value: '2000001-3000000' },
    { id: 7, label: '30-50 Lac', value: '3000001-5000000' },
    { id: 8, label: '50 Lac-1 Cr', value: '5000001-10000000' },
    { id: 9, label: '1-2 Cr', value: '10000001-20000000' },
    { id: 10, label: '2-5 Cr', value: '20000001-50000000' },
    { id: 11, label: '5-10 Cr', value: '50000001-100000000' },
  ];

  return (
    <VStack style={{ minHeight: constant.screenHeight - 350 }} justify="flex-start">
      <VStack>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('professionalDetails.fields.annual_income')}
        </Text>
        <CustomDropdown
          isSingleChoice={true}
          placeholder={''}
          data={AnnualIncomeData}
          onSelectionChange={selected => {
            setMatchesFilterData({
              ...matchesFilterData,
              annual_income: selected.length > 0 ? selected[0] : '',
            });
          }}
          selectedValues={matchesFilterData.annual_income ? [matchesFilterData.annual_income] : []}
        />
      </VStack>

      <Spacer height={16} />
      <VStack>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('professionalDetails.fields.employment_sector_code')}
        </Text>
        <CustomDropdown
          isSingleChoice={true}
          placeholder={''}
          data={dropDownValues(
            employmentSectorMasterData,
            'employment_sector_name',
            'employment_sector_code',
          )}
          onSelectionChange={selected => {
            setMatchesFilterData({
              ...matchesFilterData,
              employment_sector_code: selected.length > 0 ? selected[0] : '',
            });
          }}
          selectedValues={
            matchesFilterData.employment_sector_code
              ? [matchesFilterData.employment_sector_code]
              : []
          }
        />
      </VStack>

      <Spacer height={16} />
      <VStack>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('professionalDetails.fields.highest_education_code')}
        </Text>
        <CustomDropdown
          isSingleChoice={true}
          placeholder={''}
          data={dropDownValues(
            highestEducationMasterData,
            'highest_education_name',
            'highest_education_code',
          )}
          onSelectionChange={selected => {
            setMatchesFilterData({
              ...matchesFilterData,
              highest_education_code: selected.length > 0 ? selected[0] : '',
            });
          }}
          selectedValues={
            matchesFilterData.highest_education_code
              ? [matchesFilterData.highest_education_code]
              : []
          }
        />
      </VStack>
      <Spacer height={16} />
      <VStack>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('professionalDetails.fields.additional_degree_code')}
        </Text>
        <CustomDropdown
          isSingleChoice={true}
          placeholder={''}
          data={dropDownValues(
            highestEducationMasterData,
            'highest_education_name',
            'highest_education_code',
          )}
          onSelectionChange={selected => {
            setMatchesFilterData({
              ...matchesFilterData,
              additional_degree_code: selected.length > 0 ? selected[0] : '',
            });
          }}
          selectedValues={
            matchesFilterData.additional_degree_code
              ? [matchesFilterData.additional_degree_code]
              : []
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
          setMatchesFilterData({ ...matchesFilterData, in_srk: !matchesFilterData.in_srk })
        }>
        <Text textVariant="subtitle" color={currentTheme.colors.text}>
          {t('professionalDetails.fields.in_srk')}
        </Text>
        <Text
          color={currentTheme.colors.primary}
          family={'icon'}
          text={matchesFilterData.in_srk ? 'checkbox-checked' : 'checkbox'}
          size="md"
        />
      </TouchableOpacity>
    </VStack>
  );
};
export default ProfessionalComponent;
