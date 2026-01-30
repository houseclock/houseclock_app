import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { typography } from '../theme/typography';
import { CustomText } from './CustomText';

export const CustomInput = ({
    label,
    value,
    onChangeText,
    placeholder,
    secureTextEntry,
    style
}) => {
    return (
        <View style={[styles.container, style]}>
            {label && (
                <CustomText variant="bodySmall" color={colors.textSecondary} style={styles.label}>
                    {label}
                </CustomText>
            )}
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={colors.textTertiary}
                secureTextEntry={secureTextEntry}
            />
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
    input: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: spacing.borderRadius.medium,
        padding: spacing.medium,
        fontSize: typography.sizes.body,
        fontFamily: typography.primary,
        color: colors.textPrimary,
    },
});
