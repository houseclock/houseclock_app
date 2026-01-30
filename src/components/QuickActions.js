import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { CustomText } from './CustomText';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { Feather } from '@expo/vector-icons';

const ActionButton = ({ icon, label, onPress }) => (
    <TouchableOpacity style={styles.button} onPress={onPress}>
        <View style={styles.iconCircle}>
            <Feather name={icon} size={24} color={colors.primary} />
        </View>
        <CustomText variant="caption" weight="medium" style={styles.label}>{label}</CustomText>
    </TouchableOpacity>
);

export const QuickActions = ({ onAddMaintenance, onAddItem, onViewAll }) => {
    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <ActionButton icon="tool" label="Add Task" onPress={onAddMaintenance} />
                <ActionButton icon="plus-circle" label="Add Item" onPress={onAddItem} />
                {onViewAll && <ActionButton icon="grid" label="All Items" onPress={onViewAll} />}
                {/* Placeholder for 4th action or keep as 3 */}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.xl,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    button: {
        alignItems: 'center',
    },
    iconCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.tiny,
        borderWidth: 1,
        borderColor: colors.border,
    },
    label: {
        fontSize: 12,
        textAlign: 'center',
    }
});
