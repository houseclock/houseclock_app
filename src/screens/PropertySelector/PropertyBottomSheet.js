import React, { useState } from 'react';
import { View, StyleSheet, Modal, TouchableOpacity, ScrollView, SafeAreaView, Dimensions } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { CustomText } from '../../components/CustomText';
import { CustomButton } from '../../components/CustomButton';
import { PropertyCard } from './PropertyCard';
import { AddPropertyForm } from './AddPropertyForm';
import { useProperty } from '../../context/PropertyContext';
import { Feather } from '@expo/vector-icons';

export const PropertyBottomSheet = ({ visible, onClose }) => {
    const { properties, activePropertyId, selectProperty, addProperty } = useProperty();
    const [isAdding, setIsAdding] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSelect = (propertyId) => {
        selectProperty(propertyId);
        onClose();
    };

    const handleCreate = (data) => {
        setLoading(true);
        // Simulate API
        setTimeout(() => {
            const newProperty = {
                id: `prop_${Date.now()}`,
                ...data,
                image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80', // Default image
                color: colors.primary,
            };

            addProperty(newProperty);
            setLoading(false);
            setIsAdding(false);
            onClose();
        }, 800);
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1} />

                <View style={styles.sheet}>
                    <View style={styles.handle} />

                    <ScrollView contentContainerStyle={styles.content}>
                        {!isAdding ? (
                            <>
                                <View style={styles.header}>
                                    <CustomText variant="title" weight="semibold">Switch Property</CustomText>
                                    <TouchableOpacity onPress={() => setIsAdding(true)} style={styles.addButton}>
                                        <Feather name="plus" size={20} color={colors.primary} />
                                    </TouchableOpacity>
                                </View>

                                {properties.map(prop => (
                                    <PropertyCard
                                        key={prop.id}
                                        property={prop}
                                        isActive={activePropertyId === prop.id}
                                        onPress={() => handleSelect(prop.id)}
                                    />
                                ))}
                            </>
                        ) : (
                            <AddPropertyForm
                                onSubmit={handleCreate}
                                onCancel={() => setIsAdding(false)}
                                loading={loading}
                            />
                        )}

                        {/* Safe area spacer */}
                        <View style={{ height: 40 }} />
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
    },
    sheet: {
        backgroundColor: colors.background,
        borderTopLeftRadius: spacing.borderRadius.xl,
        borderTopRightRadius: spacing.borderRadius.xl,
        maxHeight: '85%',
        minHeight: '40%',
    },
    handle: {
        width: 40,
        height: 4,
        backgroundColor: colors.border,
        borderRadius: 2,
        alignSelf: 'center',
        marginVertical: spacing.small,
    },
    content: {
        padding: spacing.screenPadding,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.medium,
    },
    addButton: {
        padding: 8,
        borderRadius: spacing.borderRadius.circle,
        backgroundColor: colors.surfaceSubtle,
    }
});
