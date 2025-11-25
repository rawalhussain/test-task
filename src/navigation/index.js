import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';

import MainNavigator from './MainNavigator';
import { navigationRef } from '../services/NavigationService';

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#ffffff',
  },
};

const AppNavigation = () => (
  <NavigationContainer ref={navigationRef}>
    <MainNavigator />
  </NavigationContainer>
);

export default AppNavigation;
