import React from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { CustomText } from './CustomText';

export const CustomButton = ({
    title,
    onPress,
    variant = 'primary', // primary, secondary, ghost
    loading = false,
    disabled = false,
    style,
    icon
}) => {
    const isPrimary = variant === 'primary';
    const isSecondary = variant === 'secondary';

    const containerStyle = [
        styles.container,
        isPrimary && styles.primaryContainer,
        isSecondary && styles.secondaryContainer,
        disabled && styles.disabledContainer,
        style
    ];

    const textColor = isPrimary ? colors.textInverse : colors.primary;

    return (
        <TouchableOpacity
            style={containerStyle}
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.8}
        >
            {loading ? (
                <ActivityIndicator color={textColor} />
            ) : (
                <>
                    {icon}
                    <CustomText
                        variant="body"
                        weight="medium"
                        color={disabled ? colors.textTertiary : textColor}
                        style={icon ? { marginLeft: spacing.small } : {}}
                    >
                        {title}
                    </CustomText>
                </>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        paddingHorizontal: spacing.large,
        borderRadius: spacing.borderRadius.medium,
        minHeight: 52,
    },
    primaryContainer: {
        backgroundColor: colors.primary,
    },
    secondaryContainer: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: colors.border,
    },
    disabledContainer: {
        backgroundColor: colors.surfaceSubtle,
        borderColor: 'transparent',
    },
});
