import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { typography } from '../theme/typography';
import { colors } from '../theme/colors';

export const CustomText = ({
    children,
    style,
    variant = 'body',
    weight = 'regular',
    color = colors.textPrimary,
    ...props
}) => {
    const textStyles = [
        styles.base,
        {
            fontSize: typography.sizes[variant],
            fontWeight: typography.weights[weight],
            color: color,
        },
        style
    ];

    return (
        <Text style={textStyles} {...props}>
            {children}
        </Text>
    );
};

const styles = StyleSheet.create({
    base: {
        fontFamily: typography.primary,
    },
});
