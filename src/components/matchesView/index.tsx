import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Linking, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import { UserData } from '$api//auth/models.tsx';
import DashBoard from '$api//dashboard';
import { UpdateInterestedProps } from '$api//dashboard/models';
import createStyles from '$components/matchesView/styles.ts';
import OtherMediaView from '$components/otherMediaView';
import HStack from '$components/stack/h-stack';
import Spacer from '$components/stack/spacer';
import VStack from '$components/stack/v-stack';
import Text from '$components/text';

import { screenConstant } from '../../navigation/utils.ts';
import constant from '../../shared/app-constant/index.ts';
import { debounce } from '../../shared/app-helper';
import { useTheme } from '../../shared/provider';

interface MatchesViewProps {
  item: UserData;
  index: number;
  itemHeight?: number;
  setData?: React.Dispatch<React.SetStateAction<UserData[]>>;
  screenType?: 'favourite' | 'interested' | 'matches';
  selectedInterestedTab?: string;
}

const MatchesView = ({
  item,
  index,
  itemHeight = 100,
  setData,
  screenType = 'matches',
  selectedInterestedTab,
}: MatchesViewProps) => {
  const navigation = useNavigation<any>();
  const { currentTheme } = useTheme();
  const styles = createStyles({ currentTheme });

  const updateItem = (updates: Partial<UserData>, actionType: 'like' | 'interested') => {
    if (setData) {
      setData(prev => {
        const newData = [...prev];
        const currentItem = newData[index];

        let shouldRemove = false;

        if (screenType === 'matches') {
          if (actionType === 'interested') {
            shouldRemove = true;
          } else if (actionType === 'like') {
            shouldRemove = false;
          }
        }

        if (screenType === 'interested') {
          if (actionType === 'interested') {
            shouldRemove = true;
          } else if (actionType === 'like') {
            shouldRemove = false;
          }
        }

        if (screenType === 'favourite') {
          if (actionType === 'like') {
            if (currentItem.is_favourite && updates.is_favourite === false) {
              shouldRemove = true;
            }
          } else if (actionType === 'interested') {
            shouldRemove = true;
          }
        }

        if (shouldRemove) {
          newData.splice(index, 1);
        } else {
          newData[index] = { ...currentItem, ...updates };
        }

        return newData;
      });
    }
  };

  const likeUnlike = () => {
    const params = {
      wishlist_user_code: item.user_code,
      is_favourite: !item.is_favourite,
    };

    DashBoard.updateFavourites(params)
      .then(res => {
        console.log(res, 'reererererer');
      })
      .catch(err => {
        console.log('error', err.data);
      });
  };

  const updateInterested = (status: 'Pending' | 'Rejected' | 'Accepted') => {
    const params: UpdateInterestedProps = {
      receiver_user_code: item.user_code,
      action: status,
    };

    DashBoard.updateInterested(params)
      .then(res => {
        console.log(res, 'reererererer interested');
      })
      .catch(err => {
        console.log('error', err.data);
      });
  };

  const makeCall = () => {
    const phoneNumber = 'tel:' + constant.adminMobNumber;
    Linking.openURL(phoneNumber);
  };

  const text1 = `${item?.first_name ?? ''} ${item?.last_name ?? ''}`.trim();

  const text2 =
    `${item?.age ?? ''}${item?.age ? ' Years' : ''}${item?.age && item?.height_ft ? ', ' : ''}${item?.height_ft ?? ''}`.trim();

  const text3 =
    `${item.mother_tongue_name ?? ''}${item.cast_name ? `, ${item.cast_name}` : ''} ${item.city || item.state ? '•' : ''} ${item.city ?? ''} ${item.state ?? ''}`.trim();

  return (
    <VStack height={itemHeight}>
      <OtherMediaView item={item} />

      <VStack style={styles.actionContainer}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => {
            updateItem({ is_favourite: !item.is_favourite }, 'like');
            debounce(() => {
              likeUnlike();
            }, 1000);
          }}>
          <Text
            family="icon"
            size="2xl"
            color={currentTheme.colors.likeUnlike}
            text={item.is_favourite ? 'heart-fill-2' : 'heart'}
          />
        </TouchableOpacity>

        <Spacer height={16} />

        {/*<TouchableOpacity style={styles.shareButton} activeOpacity={0.7}>*/}
        {/*  <Text family="icon" size="1md" color={currentTheme.colors.textWhite} text="share" />*/}
        {/*</TouchableOpacity>*/}
      </VStack>

      <LinearGradient
        colors={currentTheme.colors.imageGradiant}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}>
        <VStack style={styles.contentContainer}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              if (item.user_code) {
                navigation.navigate(screenConstant.OtherProfile, { user_code: item.user_code });
              }
            }}>
            <Text textVariant="title" color={currentTheme.colors.textWhite} text={text1} />
            <Text textVariant="subtitle" color={currentTheme.colors.textWhite} text={text2} />
            <Text textVariant="subtitle" color={currentTheme.colors.textWhite} text={text3} />
          </TouchableOpacity>

          <Spacer height={20} />

          {screenType === 'interested' ? (
            <>
              {selectedInterestedTab === 'interestedInYou' ? (
                <TouchableOpacity
                  onPress={() => {
                    makeCall();
                  }}
                  style={[styles.button, { backgroundColor: currentTheme.colors.green }]}
                  activeOpacity={0.7}>
                  <Text
                    color={currentTheme.colors.textWhite}
                    family="icon"
                    text="call"
                    size="2md"
                  />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  style={styles.button}
                  activeOpacity={0.7}
                  onPress={() => {
                    updateItem({ user_code: item.user_code }, 'interested');
                    updateInterested('Rejected');
                  }}>
                  <Text color={currentTheme.colors.text} family="icon" text="close" size="2md" />
                </TouchableOpacity>
              )}
            </>
          ) : (
            <HStack style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.button}
                activeOpacity={0.7}
                onPress={() => {
                  updateItem({ user_code: item.user_code }, 'interested');
                  updateInterested('Rejected');
                }}>
                <Text color={currentTheme.colors.text} family="icon" text="close" size="2md" />
              </TouchableOpacity>

              <Spacer />

              <TouchableOpacity
                onPress={() => {
                  updateItem({ user_code: item.user_code }, 'interested');
                  updateInterested('Pending');
                }}
                style={[styles.button, { backgroundColor: currentTheme.colors.green }]}
                activeOpacity={0.7}>
                <Text
                  color={currentTheme.colors.textWhite}
                  family="icon"
                  text="large-tick"
                  size="2md"
                />
              </TouchableOpacity>
            </HStack>
          )}
        </VStack>
      </LinearGradient>
    </VStack>
  );
};

export default MatchesView;
