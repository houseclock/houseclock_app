import React from 'react';
import { View, StyleSheet } from 'react-native';
import { CustomCard } from './CustomCard';
import { CustomText } from './CustomText';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { Feather } from '@expo/vector-icons';

const StatCard = ({ icon, value, label, color = colors.primary, alert }) => (
    <CustomCard style={[styles.card, alert && styles.alertCard]}>
        <View style={[styles.iconBox, { backgroundColor: alert ? colors.error + '20' : color + '15' }]}>
            <Feather name={icon} size={20} color={alert ? colors.error : color} />
        </View>
        <CustomText variant="title" weight="bold" style={styles.value}>{value}</CustomText>
        <CustomText variant="caption" color={colors.textSecondary} style={styles.label}>{label}</CustomText>
    </CustomCard>
);

export const StatsOverview = ({ stats }) => {
    return (
        <View style={styles.container}>
            <StatCard
                icon="box"
                value={stats.totalItems}
                label="Items"
                color={colors.primary}
            />
            <StatCard
                icon="tool"
                value={stats.upcomingTasks}
                label="Upcoming"
                color={colors.secondary}
            />
            <StatCard
                icon="shield"
                value={stats.expiringWarranties}
                label="Expiring"
                color={colors.alert}
                alert={stats.expiringWarranties > 0}
            />
            <StatCard
                icon="alert-circle"
                value={stats.overdueTasks}
                label="Overdue"
                color={colors.error}
                alert={stats.overdueTasks > 0}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.large,
        gap: spacing.tiny,
    },
    card: {
        flex: 1,
        alignItems: 'center',
        padding: spacing.small,
        marginHorizontal: 2,
    },
    alertCard: {
        borderColor: colors.error,
        borderWidth: 1,
    },
    iconBox: {
        padding: 8,
        borderRadius: 12,
        marginBottom: spacing.small,
    },
    value: {
        marginBottom: 2,
        fontSize: 18,
    },
    label: {
        fontSize: 10,
        textAlign: 'center',
    }
});
