import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import RootNavigator from './src/navigation/RootNavigator';
import { FinanceProvider } from './src/context/FinanceContext';

export default function App() {
  return (
    <FinanceProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <RootNavigator />
      </NavigationContainer>
    </FinanceProvider>
  );
}