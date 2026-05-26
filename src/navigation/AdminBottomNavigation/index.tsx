import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ParamListBase, RouteProp } from '@react-navigation/native';
import React from 'react';

import Text from '$components/text';
import { getFontFamily, getFontSize } from '$components/text/utils';
import CreateBroadcast from '$screens/Admin/createbroadcast/index.tsx';
import Inquiry from '$screens/Admin/Inquiry';
import Settings from '$screens/settings';

import { useTheme } from '../../shared/provider';
import { screenConstant } from '../utils.ts';

const Tab = createBottomTabNavigator();

const AdminBottomNavigation = () => {
  const { currentTheme } = useTheme();

  const tabIcon = ({
    focused,
    route,
  }: {
    focused: boolean;
    route: RouteProp<ParamListBase, string>;
  }) => {
    const iconSource = { title: '', color: '' };

    if (route.name === screenConstant.Inquiry) {
      iconSource.title = 'inquiry';
      iconSource.color = focused ? currentTheme.colors.primary : currentTheme.colors.text;
    } else if (route.name === 'Broadcast') {
      iconSource.title = 'broadcast';
      iconSource.color = focused ? currentTheme.colors.primary : currentTheme.colors.text;
    } else if (route.name === 'Settings') {
      iconSource.title = 'settings';
      iconSource.color = focused ? currentTheme.colors.primary : currentTheme.colors.text;
    }

    return <Text family="icon" text={iconSource.title} color={iconSource.color} />;
  };

  return (
    <Tab.Navigator
      initialRouteName={screenConstant.Inquiry}
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarIcon: ({ focused }) => tabIcon({ focused, route }),
        tabBarActiveTintColor: currentTheme.colors.primary,
        tabBarInactiveTintColor: currentTheme.colors.text,
        tabBarStyle: {
          backgroundColor: currentTheme.colors.background,
        },
        tabBarLabelStyle: {
          fontFamily: getFontFamily('semibold'),
          fontSize: getFontSize('xs'),
        },
      })}>
      <Tab.Screen name={screenConstant.Inquiry} component={Inquiry} />
      <Tab.Screen name={'Broadcast'} component={CreateBroadcast} />
      <Tab.Screen name={screenConstant.Settings} component={Settings} />
    </Tab.Navigator>
  );
};

export default AdminBottomNavigation;
