import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { CustomHeader } from '../../components/CustomHeader';
import { CustomText } from '../../components/CustomText';
import { CustomCard } from '../../components/CustomCard';
import { useProperty } from '../../context/PropertyContext';
import { useDashboardStats } from '../../services/api_hooks/dashboard_hooks';
import { Feather } from '@expo/vector-icons';
import { isTaskOverdue } from '../../utils/dateUtils';

export default function UrgentActionsScreen({ navigation }) {
    const { activeProperty } = useProperty();
    const { items, tasks } = useDashboardStats(activeProperty?.id);

    // Filter Overdue Tasks
    const overdueTasks = tasks.filter(t => isTaskOverdue(t.nextDue) && t.status !== 'completed');

    // Filter Expiring Warranties (next 30 days)
    const expiringWarranties = items.filter(i => {
        if (!i.purchaseDate || !i.warrantyMonths) return false;
        const purchase = new Date(i.purchaseDate);
        const expiry = new Date(purchase);
        expiry.setMonth(purchase.getMonth() + parseInt(i.warrantyMonths));
        const now = new Date();
        const next30Days = new Date();
        next30Days.setDate(now.getDate() + 30);
        return expiry >= now && expiry <= next30Days;
    });

    const getExpiryDate = (item) => {
        const purchase = new Date(item.purchaseDate);
        const expiry = new Date(purchase);
        expiry.setMonth(purchase.getMonth() + parseInt(item.warrantyMonths));
        return expiry.toLocaleDateString();
    };

    return (
        <View style={styles.container}>
            <CustomHeader title="Urgent Actions" showBack />
            <ScrollView contentContainerStyle={styles.content}>

                {/* Overdue Maintenance */}
                <View style={styles.section}>
                    <CustomText variant="titleSmall" weight="semibold" style={styles.sectionTitle}>
                        Overdue Maintenance ({overdueTasks.length})
                    </CustomText>
                    {overdueTasks.length > 0 ? (
                        overdueTasks.map(task => {
                            const relatedItem = items.find(i => i.id === task.itemId);
                            return (
                                <CustomCard
                                    key={task.id}
                                    style={[styles.card, { backgroundColor: '#FEF2F2', borderColor: '#FECACA', borderWidth: 1 }]}
                                    onPress={() => navigation.navigate('ItemDetail', { itemId: task.itemId })}
                                >
                                    <View style={styles.row}>
                                        <View style={styles.textContainer}>
                                            <CustomText weight="bold">{task.title}</CustomText>
                                            <CustomText weight="medium" variant="caption" color={colors.textSecondary}>
                                                {relatedItem ? relatedItem.name : 'General Property'}
                                            </CustomText>
                                            <CustomText variant="caption" color={colors.error}>
                                                Due: {new Date(task.nextDue).toLocaleDateString()}
                                            </CustomText>
                                        </View>
                                        <Feather name="alert-circle" size={20} color={colors.error} />
                                    </View>
                                </CustomCard>
                            );
                        })
                    ) : (
                        <CustomText color={colors.textSecondary}>No overdue tasks.</CustomText>
                    )}
                </View>

                {/* Expiring Warranties */}
                <View style={styles.section}>
                    <CustomText variant="titleSmall" weight="semibold" style={styles.sectionTitle}>
                        Expiring Warranties ({expiringWarranties.length})
                    </CustomText>
                    {expiringWarranties.length > 0 ? (
                        expiringWarranties.map(item => (
                            <CustomCard
                                key={item.id}
                                style={styles.card}
                                onPress={() => navigation.navigate('ItemDetail', { itemId: item.id })}
                            >
                                <View style={styles.row}>
                                    <View style={styles.textContainer}>
                                        <CustomText weight="bold">{item.name}</CustomText>
                                        <CustomText variant="caption" color={colors.warning}>
                                            Expires: {getExpiryDate(item)}
                                        </CustomText>
                                    </View>
                                    <Feather name="shield" size={20} color={colors.warning} />
                                </View>
                            </CustomCard>
                        ))
                    ) : (
                        <CustomText color={colors.textSecondary}>No expiring warranties.</CustomText>
                    )}
                </View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: spacing.screenPadding,
    },
    section: {
        marginBottom: spacing.large,
    },
    sectionTitle: {
        marginBottom: spacing.small,
    },
    card: {
        marginBottom: spacing.small,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    textContainer: {
        gap: spacing.tiny,
    }
});
