import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { NavigatorScreenParams } from '@react-navigation/native';
import LaunchScreen from '../screens/LaunchScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import SecurityPinScreen from '../screens/SecurityPinScreen';
import NewPasswordScreen from '../screens/NewPasswordScreen';
import PasswordChangedScreen from '../screens/PasswordChangedScreen';
import FingerprintScreen from '../screens/FingerprintScreen';
import MainTabs, { MainTabParamList } from './MainTabs';
import NotificationScreen from '../screens/NotificationScreen';
import AccountBalanceScreen from '../screens/AccountBalanceScreen';
import QuickAnalysisScreen from '../screens/QuickAnalysisScreen';
import CategoryDetailScreen from '../screens/CategoryDetailScreen';
import AddExpenseScreen from '../screens/AddExpenseScreen';
import SearchScreen from '../screens/SearchScreen';
import CalendarScreen from '../screens/CalendarScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import ProfileExtrasNavigator, { ProfileExtrasParamList } from './ProfileExtrasNavigator';

export type RootStackParamList = {
  Launch: undefined;
  Onboarding: undefined;
  Login: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
  SecurityPin: undefined;
  NewPassword: undefined;
  PasswordChanged: undefined;
  Fingerprint: undefined;
  Main: NavigatorScreenParams<MainTabParamList> | undefined;
  ProfileExtras: NavigatorScreenParams<ProfileExtrasParamList> | undefined;
  Notification: undefined;
  AccountBalance: undefined;
  QuickAnalysis: undefined;
  CategoryDetail: { categoryName: string };
  AddExpense: { defaultCategory?: string } | undefined;
  Search: undefined;
  Calendar: undefined;
  EditProfile: undefined;
};

import { AddExpenseScreen } from '../screens/AddExpenseScreen';
import { CalendarScreen } from '../screens/CalendarScreen';
import { CategoryDetailScreen } from '../screens/CategoryDetailScreen';
import { EditProfileScreen } from '../screens/EditProfileScreen';
import {
  AccountBalanceScreen,
  NotificationScreen,
  OnlineSupportScreen,
  QuickAnalysisScreen,
  SecurityScreen,
  SettingsScreen,
} from '../screens/MoreScreens';
import { SearchScreen } from '../screens/SearchScreen';
import { RootStackParamList } from '../types';
import { MainTabs } from './MainTabs';


const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="Search" component={SearchScreen} />
      <Stack.Screen name="Calendar" component={CalendarScreen} />
      <Stack.Screen name="CategoryDetail" component={CategoryDetailScreen} />
      <Stack.Screen name="AddExpense" component={AddExpenseScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="Notifications" component={NotificationScreen} />
      <Stack.Screen name="Security" component={SecurityScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
      <Stack.Screen name="OnlineSupport" component={OnlineSupportScreen} />
      <Stack.Screen name="QuickAnalysis" component={QuickAnalysisScreen} />

      <Stack.Screen name="CategoryDetail" component={CategoryDetailScreen} />
      <Stack.Screen name="AddExpense" component={AddExpenseScreen} />
      <Stack.Screen name="Search" component={SearchScreen} />
      <Stack.Screen name="Calendar" component={CalendarScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="ProfileExtras" component={ProfileExtrasNavigator} />

      <Stack.Screen name="AccountBalance" component={AccountBalanceScreen} />

    </Stack.Navigator>
  );
};
