import React, { useState } from 'react';

import { InquiryUserData } from '$api//admin/models.tsx';
import DashBoard from '$api//dashboard';
import { UpdateInterestedProps } from '$api//dashboard/models.tsx';
import Button from '$components/button';
import RNFastImage from '$components/FastImage';
import createStyles from '$components/inquiryItem/styles.ts';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';
import { showToast } from '$components/toast';

import appStyle from '../../shared/app-style';
import { useTheme } from '../../shared/provider';

interface InquiryItemProps {
  item: InquiryUserData;
  index: number;
  setData?: React.Dispatch<React.SetStateAction<InquiryUserData[]>>;
}

const InquiryItem = ({ item, index, setData }: InquiryItemProps) => {
  const { currentTheme } = useTheme();
  const appStyles = appStyle(currentTheme);
  const styles = createStyles({ currentTheme });

  const [isLoader, setIsLoader] = useState<boolean>(false);

  const updateItem = (_item = item, actionType = 'Accepted') => {
    switch (actionType) {
      case 'Accepted': {
        setIsLoader(true);

        const params: UpdateInterestedProps = {
          receiver_user_code: item.user_code,
          sender_user_code: item.sender_user_code,
          action: actionType,
        };

        DashBoard.updateInterested(params)
          .then(() => {
            setIsLoader(false);

            if (setData) {
              setData(prev => {
                const newData = [...prev];
                newData.splice(index, 1);

                return newData;
              });
            }
          })
          .catch(error => {
            showToast('error', error.data.message);
            setIsLoader(false);
          });

        return;
      }
    }
  };

  const marginTop = index === 0 ? 16 : 0;

  return (
    <VStack
      backgroundColor={currentTheme.colors.background}
      style={[appStyles.smallShadow, styles.container, { marginTop }]}>
      <HStack>
        <VStack align={'center'} style={appStyles.fullScreen}>
          <RNFastImage uri={item.sender_document_profile[0].file_url} style={styles.image} />
          <Spacer width={8} />
          <Text
            textAlign={'center'}
            textVariant={'body-bold'}
            numberOfLines={2}
            text={item.sender_full_name}
            color={currentTheme.colors.text}
          />
        </VStack>

        <Spacer width={16} />
        <VStack align={'center'}>
          <Text
            color={currentTheme.colors.primary}
            family={'icon'}
            size={'1xl'}
            text={'arrow-right'}
            textAlign={'right'}
          />
          <Text
            textVariant={'caption-bold'}
            numberOfLines={2}
            translationKey={'interestedIn'}
            color={currentTheme.colors.primary}
            style={styles.arrowContainer}
          />
        </VStack>
        <Spacer width={16} />

        <VStack style={appStyles.fullScreen} align={'center'}>
          <RNFastImage uri={item.user_document_profile[0].file_url} style={styles.image} />
          <Spacer width={8} />
          <Text
            textAlign={'center'}
            textVariant={'body-bold'}
            numberOfLines={2}
            text={item.user_full_name}
            color={currentTheme.colors.text}
            style={appStyles.fullScreen}
          />
        </VStack>
      </HStack>

      <Button
        translationKey={'accept'}
        onPress={() => updateItem(item)}
        loading={isLoader}
        style={styles.acceptButton}
      />
    </VStack>
  );
};

export default InquiryItem;
