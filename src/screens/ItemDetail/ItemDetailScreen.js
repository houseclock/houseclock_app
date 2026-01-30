import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { CustomHeader } from '../../components/CustomHeader';
import { CustomText } from '../../components/CustomText';
import { CustomCard } from '../../components/CustomCard';
import { useItemDetail } from '../../services/api_hooks/item_hooks';
import { CustomButton } from '../../components/CustomButton';
import { Feather } from '@expo/vector-icons';
import { isTaskOverdue } from '../../utils/dateUtils';

const MetaRow = ({ icon, label, value }) => (
    <View style={styles.metaRow}>
        <View style={styles.labelContainer}>
            <Feather name={icon} size={16} color={colors.textSecondary} />
            <CustomText variant="bodySmall" color={colors.textSecondary} style={styles.metaLabel}>
                {label}
            </CustomText>
        </View>
        <CustomText variant="body" weight="medium">{value || 'N/A'}</CustomText>
    </View>
);

import { TaskDetailModal } from '../../components/TaskDetailModal';
import { useMaintenance } from '../../context/MaintenanceContext';
import { useRoom } from '../../context/RoomContext';
// ... 

export default function ItemDetailScreen({ route, navigation }) {
    const { itemId } = route.params || {};
    const { item, loading } = useItemDetail(itemId);
    const { tasks, completeTask, deleteTask, getTaskHistory, getHistoryByItem } = useMaintenance();
    const { getRoomById } = useRoom();
    const [selectedTaskId, setSelectedTaskId] = useState(null);

    const relatedRoom = item?.roomId ? getRoomById(item.roomId) : null;

    // Filter tasks for this specific item
    const itemTasks = tasks.filter(t => t.itemId === itemId);

    // Get the currently selected task object from the live data
    const activeTask = selectedTaskId ? tasks.find(t => t.id === selectedTaskId) : null;

    const getWarrantyExpiry = (item) => {
        if (!item.purchaseDate || !item.warrantyMonths) return 'N/A';
        const purchase = new Date(item.purchaseDate);
        const expiry = new Date(purchase);
        expiry.setMonth(purchase.getMonth() + parseInt(item.warrantyMonths));
        return expiry.toLocaleDateString();
    };

    if (loading || !item) {
        return (
            <View style={styles.container}>
                <CustomHeader title="Loading..." showBack />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <CustomHeader title="Item Details" showBack />

            <ScrollView contentContainerStyle={styles.content}>
                {/* Banner/Header */}
                {item.image && (
                    <View style={styles.imageContainer}>
                        <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
                    </View>
                )}

                <View style={styles.header}>
                    <CustomText variant="titleLarge" weight="bold">{item.name}</CustomText>
                    <View style={styles.badge}>
                        <CustomText variant="caption" color={colors.primary} weight="bold">{item.category}</CustomText>
                    </View>
                </View>

                {/* Specs Card */}
                <CustomCard style={styles.section}>
                    <CustomText variant="titleSmall" weight="semibold" style={styles.sectionTitle}>
                        Specifications
                    </CustomText>
                    <MetaRow icon="tag" label="Model" value={item.modelNumber} />
                    <MetaRow icon="hash" label="Serial" value={item.serialNumber} />
                    <MetaRow icon="map-pin" label="Location" value={relatedRoom ? relatedRoom.name : item.location} />
                </CustomCard>

                {/* Warranty Card */}
                <CustomCard style={styles.section}>
                    <CustomText variant="titleSmall" weight="semibold" style={styles.sectionTitle}>
                        Warranty
                    </CustomText>
                    <MetaRow icon="calendar" label="Purchased" value={item.purchaseDate} />
                    <MetaRow icon="clock" label="Duration" value={item.warrantyMonths ? `${item.warrantyMonths} Months` : 'N/A'} />
                    <MetaRow icon="shield" label="Expires" value={getWarrantyExpiry(item)} />
                </CustomCard>

                {/* Maintenance Tasks */}
                <CustomCard style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <CustomText variant="titleSmall" weight="semibold">Maintenance Schedule</CustomText>
                    </View>

                    {itemTasks.length > 0 ? (
                        itemTasks.map(task => {
                            const isOverdue = isTaskOverdue(task.nextDue) && task.status !== 'completed';

                            return (
                                <View key={task.id} style={[styles.taskRow, isOverdue && styles.taskRowOverdue]}>
                                    <View style={{ flex: 1 }}>
                                        <CustomText weight="medium" color={isOverdue ? colors.danger : colors.text}>
                                            {task.title}
                                        </CustomText>
                                        <CustomText variant="caption" color={isOverdue ? colors.danger : colors.textSecondary}>
                                            {isOverdue ? 'Overdue: ' : 'Due: '}
                                            {new Date(task.nextDue).toLocaleDateString()}
                                        </CustomText>
                                    </View>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                        <View style={[styles.frequencyBadge, isOverdue && styles.frequencyBadgeOverdue]}>
                                            <CustomText variant="caption" color={isOverdue ? colors.danger : colors.primary}>
                                                {task.frequencyMonths === 1 ? 'Monthly' :
                                                    task.frequencyMonths === 3 ? 'Quarterly' :
                                                        task.frequencyMonths === 6 ? 'Biannually' : 'Yearly'}
                                            </CustomText>
                                        </View>
                                        <TouchableOpacity onPress={() => setSelectedTaskId(task.id)}>
                                            <Feather name="settings" size={20} color={colors.textSecondary} />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            );
                        })
                    ) : (
                        <CustomText variant="bodySmall" color={colors.textSecondary} style={{ fontStyle: 'italic' }}>
                            No maintenance tasks scheduled.
                        </CustomText>
                    )}
                </CustomCard>

                <View style={styles.actionSection}>
                    <CustomButton
                        title="Add Maintenance Task"
                        icon={<Feather name="tool" size={18} color={colors.primary} />}
                        variant="secondary"
                        onPress={() => navigation.navigate('AddMaintenance', { itemId: item.id })}
                    />
                </View>

                {/* Maintenance History */}
                <CustomCard style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <CustomText variant="titleSmall" weight="semibold">Maintenance History</CustomText>
                    </View>

                    {getHistoryByItem(item.id).length > 0 ? (
                        getHistoryByItem(item.id).map(h => (
                            <View key={h.id} style={styles.historyRow}>
                                <View style={styles.historyDot} />
                                <View style={{ flex: 1 }}>
                                    <CustomText weight="medium">{h.taskTitle}</CustomText>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 }}>
                                        <CustomText variant="caption" color={colors.textSecondary}>
                                            {new Date(h.completedDate).toLocaleDateString()}
                                        </CustomText>
                                    </View>
                                    {h.notes && (
                                        <CustomText variant="caption" color={colors.textSecondary} style={{ fontStyle: 'italic', marginTop: 2 }}>
                                            {h.notes}
                                        </CustomText>
                                    )}
                                </View>
                            </View>
                        ))
                    ) : (
                        <CustomText variant="bodySmall" color={colors.textSecondary} style={{ fontStyle: 'italic' }}>
                            No maintenance history available.
                        </CustomText>
                    )}
                </CustomCard>
            </ScrollView>
            <TaskDetailModal
                visible={!!activeTask}
                task={activeTask}
                history={activeTask ? getTaskHistory(activeTask.id) : []}
                onClose={() => setSelectedTaskId(null)}
                onComplete={(id) => {
                    completeTask(id);
                    setSelectedTaskId(null);
                }}
                onDelete={(id) => {
                    deleteTask(id);
                    setSelectedTaskId(null);
                }}
                onEdit={(task) => {
                    navigation.navigate('AddMaintenance', { itemId: item.id, taskToEdit: task });
                    setSelectedTaskId(null);
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        paddingBottom: spacing.xl,
    },
    imageContainer: {
        height: 200,
        backgroundColor: colors.surfaceSubtle,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    header: {
        padding: spacing.screenPadding,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        backgroundColor: colors.surface,
    },
    badge: {
        alignSelf: 'flex-start',
        backgroundColor: colors.surfaceSubtle,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        marginTop: spacing.small,
    },
    section: {
        marginHorizontal: spacing.screenPadding,
        marginTop: spacing.medium,
    },
    actionSection: {
        padding: spacing.screenPadding,
        marginTop: spacing.medium,
    },
    sectionTitle: {
        marginBottom: spacing.medium,
    },
    metaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.small,
        paddingVertical: 4,
    },
    labelContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    metaLabel: {
        marginLeft: 8,
    },
    taskRowOverdue: {
        backgroundColor: '#FEF2F2', // Light red
        marginHorizontal: -spacing.screenPadding,
        paddingHorizontal: spacing.screenPadding,
    },
    frequencyBadgeOverdue: {
        backgroundColor: '#FECACA',
    },
    sectionHeader: { // Re-using or defining if missing
        marginBottom: spacing.medium,
    },
    taskRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: spacing.small,
        borderBottomWidth: 1,
        borderBottomColor: colors.surfaceSubtle,
    },
    frequencyBadge: {
        backgroundColor: colors.surfaceSubtle,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    historyRow: {
        flexDirection: 'row',
        marginBottom: spacing.medium,
        gap: spacing.medium,
    },
    historyDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: colors.primary,
        marginTop: 6, // Align correctly with text
    }
});
