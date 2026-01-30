import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { CustomText } from './CustomText';
import { useNavigation } from '@react-navigation/native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const CustomHeader = ({
    title,
    showBack,
    rightIcon,
    onRightPress,
    headerRight,
    onTitlePress
}) => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    const TitleComponent = onTitlePress ? TouchableOpacity : View;

    return (
        <View style={[styles.safeArea, { paddingTop: insets.top }]}>
            <View style={styles.container}>
                <View style={styles.left}>
                    {showBack && (
                        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
                            <Feather name="arrow-left" size={24} color={colors.textPrimary} />
                        </TouchableOpacity>
                    )}
                </View>

                <View style={styles.center}>
                    <TitleComponent onPress={onTitlePress} style={styles.titleContainer}>
                        <CustomText variant="title" weight="semibold">{title}</CustomText>
                        {onTitlePress && <Feather name="chevron-down" size={16} color={colors.textPrimary} style={{ marginLeft: 4 }} />}
                    </TitleComponent>
                </View>

                <View style={styles.right}>
                    {headerRight ? headerRight : (
                        rightIcon && (
                            <TouchableOpacity onPress={onRightPress} style={styles.iconButton}>
                                <Feather name={rightIcon} size={24} color={colors.primary} />
                            </TouchableOpacity>
                        )
                    )}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        backgroundColor: colors.background,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    container: {
        height: 56,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: spacing.medium,
    },
    left: {
        width: 40,
        alignItems: 'flex-start',
    },
    center: {
        flex: 1,
        alignItems: 'center',
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    right: {
        width: 40,
        alignItems: 'flex-end',
    },
    iconButton: {
        padding: 4,
    }
});
