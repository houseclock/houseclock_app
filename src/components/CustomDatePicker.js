import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Platform, Modal } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { CustomText } from './CustomText';
import { Feather } from '@expo/vector-icons';

export const CustomDatePicker = ({
    label,
    value,
    onChange,
    placeholder = 'Select date'
}) => {
    const [show, setShow] = useState(false);
    const [date, setDate] = useState(value ? new Date(value) : new Date());

    const handleDateChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;

        if (Platform.OS === 'android') {
            setShow(false);
        }

        // Format YYYY-MM-DD
        if (selectedDate) {
            const formatted = currentDate.toISOString().split('T')[0];
            onChange(formatted);
            setDate(currentDate);
        }
    };

    const formattedValue = value || placeholder;
    const isSelected = !!value;

    return (
        <View style={styles.container}>
            {label && (
                <CustomText variant="bodySmall" color={colors.textSecondary} style={styles.label}>
                    {label}
                </CustomText>
            )}

            <TouchableOpacity
                style={styles.trigger}
                onPress={() => setShow(true)}
                activeOpacity={0.7}
            >
                <CustomText
                    color={isSelected ? colors.textPrimary : colors.textTertiary}
                >
                    {formattedValue}
                </CustomText>
                <Feather name="calendar" size={20} color={colors.textTertiary} />
            </TouchableOpacity>

            {show && (
                Platform.OS === 'ios' ? (
                    <Modal
                        transparent
                        animationType="fade"
                        visible={show}
                        onRequestClose={() => setShow(false)}
                    >
                        <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={() => setShow(false)}>
                            <View style={styles.iosContainer} onStartShouldSetResponder={() => true}>
                                <View style={styles.iosHeader}>
                                    <TouchableOpacity onPress={() => setShow(false)}>
                                        <CustomText color={colors.primary} weight="semibold">Done</CustomText>
                                    </TouchableOpacity>
                                </View>
                                <DateTimePicker
                                    value={date}
                                    mode="date"
                                    display="spinner"
                                    onChange={handleDateChange}
                                    textColor={colors.textPrimary}
                                />
                            </View>
                        </TouchableOpacity>
                    </Modal>
                ) : (
                    <DateTimePicker
                        value={date}
                        mode="date"
                        display="default"
                        onChange={handleDateChange}
                    />
                )
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.medium,
    },
    label: {
        marginBottom: spacing.tiny,
        marginLeft: spacing.tiny,
    },
    trigger: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: spacing.borderRadius.medium,
        padding: spacing.medium,
        height: 50,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    iosContainer: {
        backgroundColor: colors.surface,
        paddingBottom: spacing.large,
    },
    iosHeader: {
        padding: spacing.medium,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        alignItems: 'flex-end',
        backgroundColor: colors.surfaceSubtle,
    }
});
