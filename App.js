import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { PropertyProvider } from './src/context/PropertyContext';
import { RoomProvider } from './src/context/RoomContext';
import { ItemProvider } from './src/context/ItemContext';
import { MaintenanceProvider } from './src/context/MaintenanceContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <PropertyProvider>
        <RoomProvider>
          <ItemProvider>
            <MaintenanceProvider>
              <AppNavigator />
            </MaintenanceProvider>
          </ItemProvider>
        </RoomProvider>
      </PropertyProvider>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
