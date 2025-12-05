import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Splas1hScreen from '../Screens/splash/Splash1';
import Splash2Screen from '../Screens/splash/Splash2';
import HomeScreen from '../Screens/Home';
import SettingScreen from '../Screens/Setting';
import TermScreen from '../Screens/Terms&Condition';
import PrivacyScreen from '../Screens/PrivacyPolicy';
import HelpScreen from '../Screens/Help&Support';

export type RootStackParamList = {
  Splash1: undefined;
  Splash2: undefined;
  Home: undefined;
  Setting: undefined;
  Terms: undefined;
  Privacy: undefined;
  Help: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash1" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash1" component={Splas1hScreen} />
        <Stack.Screen name="Splash2" component={Splash2Screen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Setting" component={SettingScreen} />
        <Stack.Screen name="Terms" component={TermScreen} />
        <Stack.Screen name="Privacy" component={PrivacyScreen} />
        <Stack.Screen name="Help" component={HelpScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigation;
