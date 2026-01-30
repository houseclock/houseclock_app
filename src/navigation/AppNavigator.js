import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import BottomTabs from './BottomTabs';
import PropertySelectorScreen from '../screens/PropertySelector/PropertySelectorScreen';
import { colors } from '../theme/colors';
import { View, ActivityIndicator } from 'react-native';

const Stack = createStackNavigator();

// Temporary Splash Component
const SplashScreen = ({ navigation }) => {
    React.useEffect(() => {
        setTimeout(() => {
            navigation.replace('Login');
        }, 1500);
    }, []);

    return (
        <View style={{ flex: 1, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color={colors.textInverse} />
        </View>
    );
};

// Temporary Login Component
const LoginScreen = ({ navigation }) => {
    const { CustomButton } = require('../components/CustomButton');
    const { CustomText } = require('../components/CustomText');
    const { View } = require('react-native');

    return (
        <View style={{ flex: 1, justifyContent: 'center', padding: 20, backgroundColor: colors.background }}>
            <CustomText variant="display" weight="bold" style={{ marginBottom: 40, textAlign: 'center' }}>Houseclock</CustomText>
            <CustomButton title="Get Started" onPress={() => navigation.replace('PropertySelector')} />
        </View>
    );
};

import ItemDetailScreen from '../screens/ItemDetail/ItemDetailScreen';
import AddMaintenanceScreen from '../screens/AddMaintenance/AddMaintenanceScreen';

import UrgentActionsScreen from '../screens/Dashboard/UrgentActionsScreen';
import AddRoomScreen from '../screens/AddRoom/AddRoomScreen';

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Splash" component={SplashScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="PropertySelector" component={PropertySelectorScreen} />
                <Stack.Screen name="MainTabs" component={BottomTabs} />
                <Stack.Screen name="ItemDetail" component={ItemDetailScreen} />
                <Stack.Screen name="AddMaintenance" component={AddMaintenanceScreen} />
                <Stack.Screen name="UrgentActions" component={UrgentActionsScreen} />
                <Stack.Screen name="AddRoom" component={AddRoomScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
