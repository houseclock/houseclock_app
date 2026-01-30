import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { CustomText } from '../../components/CustomText';
import { CustomCard } from '../../components/CustomCard';
import { Feather } from '@expo/vector-icons';

export const PropertyCard = ({ property, onPress, isActive }) => {
    return (
        <CustomCard
            onPress={onPress}
            style={[
                styles.card,
                isActive && styles.activeCard
            ]}
            padding={false}
        >
            <View style={styles.imageContainer}>
                <Image source={{ uri: property.image }} style={styles.image} resizeMode="cover" />
                {isActive && (
                    <View style={styles.checkBadge}>
                        <Feather name="check" size={16} color={colors.textInverse} />
                    </View>
                )}
            </View>

            <View style={styles.content}>
                <CustomText variant="titleSmall" weight="semibold" style={styles.name}>
                    {property.name}
                </CustomText>
                <View style={styles.row}>
                    <Feather name="map-pin" size={12} color={colors.textSecondary} />
                    <CustomText variant="caption" color={colors.textSecondary} style={styles.address}>
                        {property.address}
                    </CustomText>
                </View>
                <View style={styles.typeTag}>
                    <CustomText variant="caption" weight="medium" color={colors.primary}>
                        {property.type}
                    </CustomText>
                </View>
            </View>
        </CustomCard>
    );
};

const styles = StyleSheet.create({
    card: {
        marginBottom: spacing.medium,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    activeCard: {
        borderColor: colors.primary,
    },
    imageContainer: {
        height: 140,
        backgroundColor: colors.surfaceSubtle,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    checkBadge: {
        position: 'absolute',
        top: spacing.small,
        right: spacing.small,
        backgroundColor: colors.primary,
        borderRadius: spacing.borderRadius.circle,
        padding: 4,
    },
    content: {
        padding: spacing.cardPadding,
    },
    name: {
        marginBottom: 4,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.small,
    },
    address: {
        marginLeft: 4,
    },
    typeTag: {
        alignSelf: 'flex-start',
        backgroundColor: colors.surfaceSubtle,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    }
});
