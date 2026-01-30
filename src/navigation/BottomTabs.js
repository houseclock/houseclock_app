import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import DashboardScreen from '../screens/Dashboard/DashboardScreen';
import AddItemScreen from '../screens/AddItem/AddItemScreen';
import SearchScreen from '../screens/SearchScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { Platform } from 'react-native';

const Tab = createBottomTabNavigator();

import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function BottomTabs() {
    const insets = useSafeAreaInsets();
    const isIos = Platform.OS === 'ios';
    const baseHeight = isIos ? 52 : 60; // Slightly reduced base height as insets add to it
    const tabBarHeight = baseHeight + insets.bottom;

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: colors.surface,
                    borderTopColor: colors.border,
                    height: tabBarHeight,
                    paddingBottom: isIos ? insets.bottom : insets.bottom + 8, // Add a bit of padding on Android if needed, strictly insets for iOS
                    paddingTop: 8,
                    elevation: 8,
                    shadowOpacity: 0.05,
                },
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textTertiary,
                tabBarLabelStyle: {
                    fontFamily: typography.primary,
                    fontSize: 10,
                    marginTop: -4,
                    marginBottom: isIos ? 0 : 4, // Adjust label spacing
                }
            }}
        >
            <Tab.Screen
                name="Dashboard"
                component={DashboardScreen}
                options={{
                    tabBarIcon: ({ color, size }) => <Feather name="home" size={size} color={color} />,
                    tabBarLabel: 'Home'
                }}
            />
            <Tab.Screen
                name="Add"
                component={AddItemScreen}
                options={{
                    tabBarIcon: ({ color, size }) => <Feather name="plus-circle" size={size} color={color} />,
                    tabBarLabel: 'Add Item'
                }}
            />
            <Tab.Screen
                name="Search"
                component={SearchScreen}
                options={{
                    tabBarIcon: ({ color, size }) => <Feather name="search" size={size} color={color} />,
                    tabBarLabel: 'Search'
                }}
            />
            <Tab.Screen
                name="Settings"
                component={SettingsScreen}
                options={{
                    tabBarIcon: ({ color, size }) => <Feather name="settings" size={size} color={color} />,
                    tabBarLabel: 'Settings'
                }}
            />
        </Tab.Navigator>
    );
}
