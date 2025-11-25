import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppNavigation from './src/navigation';

const App = (): React.JSX.Element => (  
  <SafeAreaProvider>
    <AppNavigation />
  </SafeAreaProvider>
);

export default App;