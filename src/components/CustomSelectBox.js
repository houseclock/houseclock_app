import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Modal, FlatList, Platform } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { CustomText } from './CustomText';
import { Feather } from '@expo/vector-icons';

export const CustomSelectBox = ({
    label,
    value,
    onChange,
    options = [],
    placeholder = 'Select option'
}) => {
    const [visible, setVisible] = useState(false);

    const selectedOption = options.find(opt => opt.value === value);

    const handleSelect = (item) => {
        onChange(item.value);
        setVisible(false);
    };

    return (
        <View style={styles.container}>
            {label && (
                <CustomText variant="bodySmall" color={colors.textSecondary} style={styles.label}>
                    {label}
                </CustomText>
            )}

            <TouchableOpacity
                style={styles.trigger}
                onPress={() => setVisible(true)}
                activeOpacity={0.7}
            >
                <CustomText
                    color={selectedOption ? colors.textPrimary : colors.textTertiary}
                >
                    {selectedOption ? selectedOption.label : placeholder}
                </CustomText>
                <Feather name="chevron-down" size={20} color={colors.textTertiary} />
            </TouchableOpacity>

            <Modal
                visible={visible}
                transparent
                animationType="fade"
                onRequestClose={() => setVisible(false)}
            >
                <TouchableOpacity
                    style={styles.overlay}
                    activeOpacity={1}
                    onPress={() => setVisible(false)}
                >
                    <View style={styles.modalContent}>
                        <View style={styles.header}>
                            <CustomText variant="titleSmall" weight="semibold">{label || 'Select'}</CustomText>
                        </View>

                        <FlatList
                            data={options}
                            keyExtractor={(item) => item.value}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[styles.option, item.value === value && styles.optionSelected]}
                                    onPress={() => handleSelect(item)}
                                >
                                    <CustomText
                                        weight={item.value === value ? 'semibold' : 'regular'}
                                        color={item.value === value ? colors.primary : colors.textPrimary}
                                    >
                                        {item.label}
                                    </CustomText>
                                    {item.value === value && (
                                        <Feather name="check" size={18} color={colors.primary} />
                                    )}
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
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
        justifyContent: 'center',
        padding: spacing.large,
    },
    modalContent: {
        backgroundColor: colors.surface,
        borderRadius: spacing.borderRadius.large,
        maxHeight: '60%',
        overflow: 'hidden',
    },
    header: {
        padding: spacing.medium,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        backgroundColor: colors.surfaceSubtle,
    },
    option: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.medium,
        borderBottomWidth: 1,
        borderBottomColor: colors.divider,
    },
    optionSelected: {
        backgroundColor: colors.surfaceSubtle,
    }
});
