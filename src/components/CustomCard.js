import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';

export const CustomCard = ({
    children,
    style,
    onPress,
    padding = true
}) => {
    const Container = onPress ? TouchableOpacity : View;

    return (
        <Container
            style={[
                styles.card,
                padding && styles.padding,
                style
            ]}
            onPress={onPress}
            activeOpacity={onPress ? 0.7 : 1}
        >
            {children}
        </Container>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        borderRadius: spacing.borderRadius.large,
        borderWidth: 1,
        borderColor: colors.border,
        marginBottom: spacing.medium,
    },
    padding: {
        padding: spacing.cardPadding,
    },
});
