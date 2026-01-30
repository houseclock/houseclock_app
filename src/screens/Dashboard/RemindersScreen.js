import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { CustomHeader } from '../../components/CustomHeader';
import { CustomText } from '../../components/CustomText';
import { CustomCard } from '../../components/CustomCard';
import { useProperty } from '../../context/PropertyContext';
import { useFetchReminders } from '../../services/api_hooks/reminder_hooks';
import { TimelineCard } from './TimelineCard';
import { Feather } from '@expo/vector-icons';

export default function RemindersScreen({ navigation }) {
    const { activeProperty } = useProperty();
    const { reminders, loading } = useFetchReminders(activeProperty?.id);

    if (loading) {
        return (
            <View style={styles.container}>
                <CustomHeader title="Reminders" showBack />
                <View style={styles.center}>
                    <CustomText>Loading reminders...</CustomText>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <CustomHeader title="Reminders" showBack />
            <ScrollView contentContainerStyle={styles.content}>

                {reminders.length > 0 ? (
                    reminders.map(reminder => {
                        if (reminder.type === 'maintenance') {
                            return (
                                <TimelineCard
                                    key={reminder.id}
                                    task={reminder.data}
                                    onPress={() => navigation.navigate('ItemDetail', { itemId: reminder.data.itemId })}
                                />
                            );
                        } else {
                            // Warranty Card
                            return (
                                <CustomCard
                                    key={reminder.id}
                                    style={styles.card}
                                    onPress={() => navigation.navigate('ItemDetail', { itemId: reminder.data.id })}
                                >
                                    <View style={styles.row}>
                                        <View style={styles.iconBox}>
                                            <Feather name="shield" size={20} color={colors.warning} />
                                        </View>
                                        <View style={styles.content}>
                                            <CustomText weight="medium">{reminder.title}</CustomText>
                                            <CustomText variant="caption" color={colors.warning} style={{ marginTop: 2 }}>
                                                Expires: {new Date(reminder.date).toLocaleDateString()}
                                            </CustomText>
                                        </View>
                                    </View>
                                </CustomCard>
                            );
                        }
                    })
                ) : (
                    <View style={styles.emptyState}>
                        <Feather name="check-circle" size={48} color={colors.success} style={{ marginBottom: spacing.medium }} />
                        <CustomText variant="body" color={colors.textSecondary}>You're all caught up!</CustomText>
                        <CustomText variant="caption" color={colors.textTertiary}>No upcoming reminders.</CustomText>
                    </View>
                )}

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: spacing.screenPadding,
    },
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
        backgroundColor: '#FFFBEB', // Light yellow
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: spacing.medium,
    },
    content: {
        flex: 1,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: spacing.xxl,
    }
});
