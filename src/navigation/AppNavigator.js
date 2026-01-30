import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import BottomTabs from './BottomTabs';
import PropertySelectorScreen from '../screens/PropertySelector/PropertySelectorScreen';
import AddItemScreen from '../screens/AddItem/AddItemScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import { colors } from '../theme/colors';
import { View, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';

import ItemDetailScreen from '../screens/ItemDetail/ItemDetailScreen';
import AddMaintenanceScreen from '../screens/AddMaintenance/AddMaintenanceScreen';
import UrgentActionsScreen from '../screens/Dashboard/UrgentActionsScreen';
import AddRoomScreen from '../screens/AddRoom/AddRoomScreen';
import RemindersScreen from '../screens/Dashboard/RemindersScreen';

const Stack = createStackNavigator();

const LoadingScreen = () => (
    <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
    </View>
);

export default function AppNavigator() {
    const { user, loading } = useAuth();

    if (loading) {
        return <LoadingScreen />;
    }

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {!user ? (
                    <Stack.Screen name="Login" component={LoginScreen} />
                ) : (
                    <>
                        <Stack.Screen name="PropertySelector" component={PropertySelectorScreen} />
                        <Stack.Screen name="MainTabs" component={BottomTabs} />
                        <Stack.Screen name="ItemDetail" component={ItemDetailScreen} />
                        <Stack.Screen name="AddMaintenance" component={AddMaintenanceScreen} />
                        <Stack.Screen name="UrgentActions" component={UrgentActionsScreen} />
                        <Stack.Screen name="Reminders" component={RemindersScreen} />
                        <Stack.Screen name="Add" component={AddItemScreen} />
                        <Stack.Screen name="AddRoom" component={AddRoomScreen} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}
