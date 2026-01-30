import React from 'react';
import { View, StyleSheet, Modal, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { CustomText } from './CustomText';
import { CustomButton } from './CustomButton';
import { Feather } from '@expo/vector-icons';

export const TaskDetailModal = ({ visible, onClose, task, history = [], onComplete, onEdit, onDelete }) => {
    if (!task) return null;

    const handleDelete = () => {
        Alert.alert(
            "Delete Task",
            "Are you sure you want to delete this maintenance task? This cannot be undone.",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => {
                        onDelete(task.id);
                        onClose();
                    }
                }
            ]
        );
    };

    const handleComplete = () => {
        Alert.alert(
            "Mark as Done",
            "This will log the task as completed today and schedule the next due date based on its frequency. Continue?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Confirm",
                    onPress: () => {
                        onComplete(task.id);
                    }
                }
            ]
        );
    };

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <CustomText variant="titleSmall" weight="bold">Task Details</CustomText>
                        <TouchableOpacity onPress={onClose}>
                            <Feather name="x" size={24} color={colors.textPrimary} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.scrollContent}>
                        <View style={styles.infoSection}>
                            <CustomText variant="titleLarge" weight="bold" style={styles.title}>{task.title}</CustomText>
                            <View style={styles.row}>
                                <Feather name="calendar" size={16} color={colors.textSecondary} />
                                <CustomText style={styles.label}>Next Due: </CustomText>
                                <CustomText weight="bold">{new Date(task.nextDue).toDateString()}</CustomText>
                            </View>
                            <View style={styles.row}>
                                <Feather name="rotate-cw" size={16} color={colors.textSecondary} />
                                <CustomText style={styles.label}>Frequency: </CustomText>
                                <CustomText>{task.frequencyMonths} Months</CustomText>
                            </View>
                            <View style={styles.row}>
                                <Feather name="alert-circle" size={16} color={colors.textSecondary} />
                                <CustomText style={styles.label}>Priority: </CustomText>
                                <CustomText style={{ textTransform: 'capitalize' }} color={task.priority === 'high' ? colors.error : colors.textPrimary}>
                                    {task.priority}
                                </CustomText>
                            </View>
                        </View>

                        <View style={styles.actions}>
                            <CustomButton
                                title="Mark as Done"
                                variant="primary"
                                icon={<Feather name="check" size={18} color="white" />}
                                onPress={handleComplete}
                                style={{ marginBottom: spacing.small }}
                            />
                            <View style={styles.secondaryActions}>
                                <CustomButton
                                    title="Edit"
                                    variant="secondary"
                                    icon={<Feather name="edit-2" size={16} color={colors.primary} />}
                                    style={{ flex: 1, marginRight: spacing.small }}
                                    onPress={() => {
                                        onClose();
                                        onEdit(task);
                                    }}
                                />
                                <CustomButton
                                    title="Delete"
                                    variant="danger" // Assuming you might have a danger variant or fallback to secondary with red text style override if needed, using secondary for now but styling handling needed? Standard is usually just styling. using generic secondary and we can style text inside if supported or just standard.
                                    icon={<Feather name="trash-2" size={16} color={colors.error} />}
                                    style={{ flex: 1, borderColor: colors.error }}
                                    textColor={colors.error}
                                    onPress={handleDelete}
                                />
                            </View>
                        </View>

                        <View style={styles.historySection}>
                            <CustomText variant="titleSmall" weight="bold" style={styles.sectionHeader}>History</CustomText>
                            {history.length > 0 ? (
                                history.map(h => (
                                    <View key={h.id} style={styles.historyRow}>
                                        <View style={styles.historyDot} />
                                        <View>
                                            <CustomText variant="bodySmall" weight="semibold">Completed</CustomText>
                                            <CustomText variant="caption" color={colors.textSecondary}>
                                                {new Date(h.completedDate).toLocaleDateString()}
                                            </CustomText>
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
                                    No history recorded yet.
                                </CustomText>
                            )}
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: colors.background, // or surface
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: '80%',
        minHeight: '50%',
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.medium,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    scrollContent: {
        padding: spacing.medium,
    },
    title: {
        marginBottom: spacing.medium,
    },
    infoSection: {
        marginBottom: spacing.large,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.small,
        gap: 8
    },
    label: {
        color: colors.textSecondary,
    },
    actions: {
        marginBottom: spacing.large,
    },
    secondaryActions: {
        flexDirection: 'row',
    },
    historySection: {
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingTop: spacing.medium,
    },
    sectionHeader: {
        marginBottom: spacing.small,
    },
    historyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.medium,
        gap: spacing.medium
    },
    historyDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: colors.primary,
    }
});
