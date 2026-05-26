import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BottomTabSceneInterpolationProps } from '@react-navigation/bottom-tabs/src/types.tsx';
import { ParamListBase, RouteProp } from '@react-navigation/native';
import React from 'react';
import { Easing } from 'react-native';

import Text from '$components/text';
import { getFontFamily, getFontSize } from '$components/text/utils';
import Home from '$screens/home';
import Interested from '$screens/interested';
import Matches from '$screens/matches';
import Settings from '$screens/settings';

import { useTheme } from '../../shared/provider';
import { screenConstant } from '../utils.ts';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  const { currentTheme } = useTheme();

  const tabIcon = ({
    focused,
    route,
  }: {
    focused: boolean;
    route: RouteProp<ParamListBase, string>;
  }) => {
    const iconSource = { title: '', color: '' };

    if (route.name === 'Home') {
      iconSource.title = 'home-1';
      iconSource.color = focused ? currentTheme.colors.primary : currentTheme.colors.text;
    } else if (route.name === 'Matches') {
      iconSource.title = 'matches-3';
      iconSource.color = focused ? currentTheme.colors.primary : currentTheme.colors.text;
    } else if (route.name === 'Interested') {
      iconSource.title = 'interested-1';
      iconSource.color = focused ? currentTheme.colors.primary : currentTheme.colors.text;
    } else if (route.name === 'Settings') {
      iconSource.title = 'settings';
      iconSource.color = focused ? currentTheme.colors.primary : currentTheme.colors.text;
    }

    return <Text family="icon" text={iconSource.title} color={iconSource.color} />;
  };

  const fadeConfig = {
    animation: 'timing' as const,
    config: {
      duration: 500,
      easing: Easing.inOut(Easing.ease),
    },
  };

  const forFade = ({ current }: BottomTabSceneInterpolationProps) => ({
    sceneStyle: {
      opacity: current.progress.interpolate({
        inputRange: [-1, 0, 1],
        outputRange: [0, 1, 0],
      }),
    },
  });

  return (
    <Tab.Navigator
      initialRouteName={screenConstant.Home}
      screenOptions={({ route }) => ({
        transitionSpec: fadeConfig,
        sceneStyleInterpolator: forFade,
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
      <Tab.Screen name={screenConstant.Home} component={Home} />
      <Tab.Screen name={screenConstant.Matches} component={Matches} />
      <Tab.Screen name={screenConstant.Interested} component={Interested} />
      <Tab.Screen name={screenConstant.Settings} component={Settings} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
