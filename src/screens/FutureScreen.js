import React from 'react';
import { View } from 'react-native';
import { CustomText } from '../components/CustomText';
import { colors } from '../theme/colors';

export default function FutureScreen() {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
            <CustomText variant="title" color={colors.textSecondary}>Coming Soon</CustomText>
        </View>
    );
}
