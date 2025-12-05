import React from 'react';
import { StatusBar } from 'react-native';
import RootNavigation from './src/navigation/RootNavigation';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const App = () => {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      <RootNavigation />
    </SafeAreaProvider>
  );
};

export default App;
 