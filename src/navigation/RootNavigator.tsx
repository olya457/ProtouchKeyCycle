import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoaderScreen from '../screens/LoaderScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import SecurityDisclaimerScreen from '../screens/SecurityDisclaimerScreen';
import AppTabs from './AppTabs';
import type { ImageSourcePropType } from 'react-native';

const TAB_BG = require('../assets/tabbar_bg.png');
const TAB_ICONS: { inactive: ImageSourcePropType; active: ImageSourcePropType }[] = [
  { inactive: require('../assets/tab_1.png'),           active: require('../assets/tab_1_active.png') },
  { inactive: require('../assets/tab_2.png'),           active: require('../assets/tab_2_active.png') },
  { inactive: require('../assets/tab_3.png'),           active: require('../assets/tab_3_active.png') },
  { inactive: require('../assets/tab_4.png'),           active: require('../assets/tab_4_active.png') },
  { inactive: require('../assets/tab_5.png'),           active: require('../assets/tab_5_active.png') },
];

export type RootStackParamList = {
  Loader: undefined;
  Onboarding: undefined;
  SecurityDisclaimer: undefined;
  Tabs:
    | undefined
    | {
        tabBarBg: ImageSourcePropType;
        tabIcons: { inactive: ImageSourcePropType; active: ImageSourcePropType }[];
      };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Loader" component={LoaderScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="SecurityDisclaimer" component={SecurityDisclaimerScreen} />
      <Stack.Screen
        name="Tabs"
        component={AppTabs}
        initialParams={{
          tabBarBg: TAB_BG,
          tabIcons: TAB_ICONS,
        }}
      />
    </Stack.Navigator>
  );
}
