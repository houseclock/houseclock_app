import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { CustomHeader } from '../../components/CustomHeader';
import { CustomInput } from '../../components/CustomInput';
import { CustomButton } from '../../components/CustomButton';
import { useProperty } from '../../context/PropertyContext';
import { CustomDatePicker } from '../../components/CustomDatePicker';

import { CustomSelectBox } from '../../components/CustomSelectBox';
import { useMaintenance } from '../../context/MaintenanceContext';

const PRIORITIES = [
    { label: 'Low', value: 'low' },
    { label: 'Medium', value: 'medium' },
    { label: 'High', value: 'high' },
];

const FREQUENCIES = [
    { label: 'Monthly', value: 1 },
    { label: 'Quarterly', value: 3 },
    { label: 'Half-Yearly', value: 6 },
    { label: 'Yearly', value: 12 },
];

export default function AddMaintenanceScreen({ navigation, route }) {
    const { itemId, taskToEdit } = route.params || {};
    const { activeProperty } = useProperty();
    const { addMaintenance, updateTask } = useMaintenance();
    const [loading, setLoading] = useState(false);

    // Initial state based on edit mode or default
    const [title, setTitle] = useState(taskToEdit ? taskToEdit.title : '');
    const [lastMaintained, setLastMaintained] = useState(taskToEdit ? taskToEdit.lastCompleted : '');
    const [frequency, setFrequency] = useState(taskToEdit ? taskToEdit.frequencyMonths : 12);
    const [priority, setPriority] = useState(taskToEdit ? taskToEdit.priority : 'medium');

    const calculateNextDue = (dateStr, freqMonths) => {
        if (!dateStr) return null;
        const date = new Date(dateStr);
        date.setMonth(date.getMonth() + freqMonths);
        return date.toISOString().split('T')[0];
    };

    const handleSubmit = () => {
        if (!title || !lastMaintained) return;

        const nextDueDate = calculateNextDue(lastMaintained, frequency);

        setLoading(true);
        setTimeout(() => {
            if (taskToEdit) {
                updateTask(taskToEdit.id, {
                    title,
                    lastCompleted: lastMaintained,
                    nextDue: nextDueDate,
                    priority,
                    frequencyMonths: frequency,
                });
            } else {
                addMaintenance({
                    propertyId: activeProperty?.id,
                    itemId: itemId || null,
                    title,
                    lastCompleted: lastMaintained,
                    nextDue: nextDueDate,
                    priority,
                    frequencyMonths: frequency,
                });
            }
            setLoading(false);
            navigation.goBack();
        }, 1000);
    };

    return (
        <View style={styles.container}>
            <CustomHeader title={taskToEdit ? "Edit Maintenance" : "New Maintenance"} showBack />
            <ScrollView contentContainerStyle={styles.content}>
                <CustomInput
                    label="Task Title"
                    placeholder="e.g. Change Air Filter"
                    value={title}
                    onChangeText={setTitle}
                />

                <CustomSelectBox
                    label="Priority"
                    value={priority}
                    onChange={setPriority}
                    options={PRIORITIES}
                />

                <CustomSelectBox
                    label="Frequency"
                    value={frequency}
                    onChange={setFrequency}
                    options={FREQUENCIES}
                />

                <CustomDatePicker
                    label="Last Maintained Date"
                    value={lastMaintained}
                    onChange={setLastMaintained}
                    placeholder="Select Date"
                />

                <View style={styles.footer}>
                    <CustomButton
                        title={taskToEdit ? "Update Task" : "Schedule Task"}
                        variant="primary"
                        onPress={handleSubmit}
                        loading={loading}
                    />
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
    footer: {
        marginTop: spacing.large,
    }
});
