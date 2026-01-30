import React from 'react';
import { View, StyleSheet } from 'react-native';
import { TimelineCard } from './TimelineCard';
import { CustomText } from '../../components/CustomText';
import { spacing } from '../../theme/spacing';
import { colors } from '../../theme/colors';

export const TimelineList = ({ tasks, loading, onPressItem }) => {
    if (loading) {
        return <CustomText>Loading...</CustomText>; // Placeholder
    }

    if (tasks.length === 0) {
        return (
            <View style={styles.empty}>
                <CustomText color={colors.textSecondary}>No upcoming tasks 🎉</CustomText>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {tasks.map(task => (
                <TimelineCard
                    key={task.id}
                    task={task}
                    onPress={() => onPressItem && onPressItem(task)}
                />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: spacing.small,
    },
    empty: {
        padding: spacing.medium,
        alignItems: 'center',
    }
});
