import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { TouchableOpacity } from 'react-native';

import { UserData } from '$api//auth/models.tsx';
import DashBoard from '$api//dashboard';
import { UpdateInterestedProps } from '$api//dashboard/models';
import RNFastImage from '$components/FastImage';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';

import { screenConstant } from '../../navigation/utils.ts';
import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

import createStyles from './styles';

interface DashboardCardProps {
  item: UserData;
  index: number;
  itemWidth?: number;
  setData?: React.Dispatch<React.SetStateAction<UserData[]>>;
  isShowInterested?: boolean;
}

const DashboardCardsView = ({
  item,
  index,
  itemWidth = 100,
  setData,
  isShowInterested = false,
}: DashboardCardProps) => {
  const navigation = useNavigation<any>();

  const { currentTheme } = useTheme();
  const styles = createStyles({ currentTheme, itemWidth });
  const appStyles = appStyle();

  const text1 = `${item?.first_name ?? ''} ${item?.last_name ?? ''}`.trim();

  const text2 =
    `${item?.age ?? ''}${item?.age ? ' Years' : ''}${item?.age && item?.height_ft ? ', ' : ''}${item?.height_ft ?? ''}`.trim();

  const text3 = `${item.religion_name ?? ''}${item.cast_name ? `, ${item.cast_name}` : ''} `.trim();
  const text4 = ` ${item.city ?? ''} ${item.state ? `, ${item.state}` : ''} `.trim();

  const updateItem = () => {
    if (setData) {
      setData(prev => {
        const newData = [...prev];

        newData.splice(index, 1);

        return newData;
      });
    }
  };

  const updateInterested = () => {
    const params: UpdateInterestedProps = {
      receiver_user_code: item.user_code,
      action: 'Pending',
    };

    DashBoard.updateInterested(params)
      .then(res => {
        console.log(res, 'reererererer interested');
      })
      .catch(err => {
        console.log('error', err.data);
      });
  };

  return (
    <VStack width={itemWidth} justify="flex-start" style={[appStyles.smallShadow, styles.mainView]}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => {
          if (item.user_code) {
            navigation.navigate(screenConstant.OtherProfile, { user_code: item.user_code });
          }
        }}>
        <RNFastImage
          uri={item?.other_media?.[0]?.file_url ?? item?.document_profile?.[0]?.file_url}
          style={styles.profileImage}
        />
        <VStack style={styles.textVstack}>
          <Text
            family="bold"
            color={currentTheme.colors.text}
            text={text1}
            size="1xs"
            numberOfLines={1}
          />
          <Text
            family="semibold"
            color={currentTheme.colors.text}
            text={text2}
            size="xs"
            numberOfLines={1}
          />
          <Text
            family="semibold"
            color={currentTheme.colors.text}
            text={text3}
            size="xs"
            numberOfLines={1}
          />
          <Text
            family="semibold"
            color={currentTheme.colors.text}
            text={text4}
            size="xs"
            numberOfLines={1}
          />
          {isShowInterested && (
            <>
              <Spacer height={4} />
              <TouchableOpacity
                style={styles.interestedButton}
                activeOpacity={0.7}
                onPress={() => {
                  updateItem();
                  updateInterested();
                }}>
                <VStack style={[styles.button, { backgroundColor: currentTheme.colors.green }]}>
                  <Text
                    color={currentTheme.colors.textWhite}
                    family="icon"
                    text="large-tick"
                    size="1xs"
                  />
                </VStack>
                <Spacer width={4} />
                <Text
                  color={currentTheme.colors.green}
                  family="semibold"
                  translationKey={'interested'}
                  size="xs"
                />
              </TouchableOpacity>
            </>
          )}
        </VStack>
      </TouchableOpacity>
    </VStack>
  );
};

export default DashboardCardsView;
