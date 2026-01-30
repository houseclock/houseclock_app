import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { CustomText } from './CustomText';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { Feather } from '@expo/vector-icons';

export const UrgentAlert = ({ stats, onPress }) => {
    if (stats.urgentCount === 0) {
        return (
            <View style={[styles.container, styles.goodState]}>
                <Feather name="check-circle" size={24} color={colors.success} />
                <View style={styles.content}>
                    <CustomText weight="medium">All good for now</CustomText>
                    <CustomText variant="caption" color={colors.textSecondary}>No urgent repairs or expiries</CustomText>
                </View>
            </View>
        );
    }

    return (
        <TouchableOpacity style={[styles.container, styles.urgentState]} onPress={onPress}>
            <View style={styles.iconBox}>
                <Feather name="alert-triangle" size={24} color={colors.error} />
            </View>
            <View style={styles.content}>
                <CustomText weight="bold" color={colors.error}>{stats.urgentCount} Urgent Actions</CustomText>
                <CustomText variant="caption" color={colors.error}>
                    {stats.overdueTasks > 0 ? `${stats.overdueTasks} Overdue Tasks` : ''}
                    {stats.overdueTasks > 0 && stats.expiringWarranties > 0 ? ' • ' : ''}
                    {stats.expiringWarranties > 0 ? `${stats.expiringWarranties} Expiring Soon` : ''}
                </CustomText>
            </View>
            <Feather name="chevron-right" size={20} color={colors.error} />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.medium,
        borderRadius: spacing.borderRadius.medium,
        marginBottom: spacing.large,
    },
    goodState: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    urgentState: {
        backgroundColor: colors.error + '10', // 10% opacity
        borderWidth: 1,
        borderColor: colors.error,
    },
    iconBox: {
        marginRight: spacing.medium,
    },
    content: {
        flex: 1,
        marginLeft: spacing.small,
    }
});
