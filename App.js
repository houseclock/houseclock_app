import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { PropertyProvider } from './src/context/PropertyContext';
import { RoomProvider } from './src/context/RoomContext';
import { ItemProvider } from './src/context/ItemContext';
import { MaintenanceProvider } from './src/context/MaintenanceContext';

import { AuthProvider } from './src/context/AuthContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <PropertyProvider>
          <RoomProvider>
            <ItemProvider>
              <MaintenanceProvider>
                <AppNavigator />
              </MaintenanceProvider>
            </ItemProvider>
          </RoomProvider>
        </PropertyProvider>
      </AuthProvider>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
