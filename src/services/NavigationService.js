import { createNavigationContainerRef } from '@react-navigation/native';
import { Platform, AppState } from 'react-native';

export const navigationRef = createNavigationContainerRef();

export function reset(name, params) {
  // Prevent navigation reset when app is in background or transitioning
  if (AppState.currentState !== 'active') {
    console.log('Navigation reset blocked - app not active');
    return;
  }
  
  if (navigationRef.isReady()) {
    navigationRef.reset({
      index: 0,
      routes: [{ name, params }],
    });
  }
}

export function navigate(name, params) {
  // Prevent navigation when app is in background or transitioning
  if (AppState.currentState !== 'active') {
    console.log('Navigation blocked - app not active');
    return;
  }
  
  if (navigationRef.isReady()) {
    // Add a small delay for iOS to prevent UI jank
    if (Platform.OS === 'ios') {
      setTimeout(() => {
        navigationRef.navigate(name, params);
      }, 0);
    } else {
      navigationRef.navigate(name, params);
    }
  }
}

export function goBack() {
  if (navigationRef.isReady() && navigationRef.canGoBack()) {
    // Add a small delay for iOS to prevent UI jank
    if (Platform.OS === 'ios') {
      setTimeout(() => {
        navigationRef.goBack();
      }, 0);
    } else {
      navigationRef.goBack();
    }
  }
}
