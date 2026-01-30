import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { CustomText } from '../../components/CustomText';
import { CustomCard } from '../../components/CustomCard';
import { Feather } from '@expo/vector-icons';
import { isTaskOverdue } from '../../utils/dateUtils';

export const TimelineCard = ({ task, onPress }) => {
    const isOverdue = isTaskOverdue(task.nextDue);
    const statusColor = isOverdue ? colors.danger : colors.textSecondary;

    return (
        <CustomCard onPress={onPress} style={styles.card}>
            <View style={styles.row}>
                <View style={[styles.iconBox, isOverdue && styles.iconBoxOverdue]}>
                    <Feather
                        name={isOverdue ? 'alert-circle' : 'tool'}
                        size={20}
                        color={isOverdue ? colors.danger : colors.primary}
                    />
                </View>

                <View style={styles.content}>
                    <CustomText variant="body" weight="medium" style={styles.title}>
                        {task.title}
                    </CustomText>
                    <CustomText variant="caption" color={statusColor}>
                        {isOverdue ? `Overdue: ${task.nextDue}` : `Due: ${task.nextDue}`}
                    </CustomText>
                </View>

                <Feather name="chevron-right" size={20} color={colors.textTertiary} />
            </View>
        </CustomCard>
    );
};

const styles = StyleSheet.create({
    card: {
        marginBottom: spacing.small,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: spacing.borderRadius.small,
        backgroundColor: colors.surfaceSubtle,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: spacing.medium,
    },
    iconBoxOverdue: {
        backgroundColor: '#FEF2F2', // Light red
    },
    content: {
        flex: 1,
    },
    title: {
        marginBottom: 2,
    }
});
