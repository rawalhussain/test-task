import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/Home/HomeScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import StoryScreen from '../screens/Story/StoryScreen';
import { screens } from '../constants/screenConstants';

const Stack = createNativeStackNavigator();

const MainNavigator = () => (
  <Stack.Navigator
    initialRouteName={screens.home}
    screenOptions={{ headerShown: false }}
  >
    <Stack.Screen name={screens.home} component={HomeScreen} />
    <Stack.Screen name={screens.profile} component={ProfileScreen} />
    <Stack.Screen 
      name={screens.story} 
      component={StoryScreen}
      options={{
        animation: 'fade',
        presentation: 'fullScreenModal',
      }}
    />
  </Stack.Navigator>
);

export default MainNavigator;
