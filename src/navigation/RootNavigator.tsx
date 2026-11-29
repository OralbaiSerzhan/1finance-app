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

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Launch" component={LaunchScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="SecurityPin" component={SecurityPinScreen} />
      <Stack.Screen name="NewPassword" component={NewPasswordScreen} />
      <Stack.Screen name="PasswordChanged" component={PasswordChangedScreen} />
      <Stack.Screen name="Fingerprint" component={FingerprintScreen} />
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="Notification" component={NotificationScreen} />
      <Stack.Screen name="AccountBalance" component={AccountBalanceScreen} />
      <Stack.Screen name="QuickAnalysis" component={QuickAnalysisScreen} />
      <Stack.Screen name="CategoryDetail" component={CategoryDetailScreen} />
      <Stack.Screen name="AddExpense" component={AddExpenseScreen} />
      <Stack.Screen name="Search" component={SearchScreen} />
      <Stack.Screen name="Calendar" component={CalendarScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="ProfileExtras" component={ProfileExtrasNavigator} />
    </Stack.Navigator>
  );
}