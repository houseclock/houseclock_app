import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { CustomInput } from '../../components/CustomInput';
import { CustomButton } from '../../components/CustomButton';
import { CustomText } from '../../components/CustomText';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { CustomSelectBox } from '../../components/CustomSelectBox';

const PROPERTY_TYPES = [
    { label: 'House', value: 'House' },
    { label: 'Apartment', value: 'Apartment' },
    { label: 'Condo', value: 'Condo' },
    { label: 'Vacation Home', value: 'Vacation Home' },
];

export const AddPropertyForm = ({ onSubmit, onCancel, loading }) => {
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [type, setType] = useState('');

    return (
        <View style={styles.form}>
            <CustomText variant="titleSmall" weight="semibold" style={styles.title}>
                Add New Property
            </CustomText>

            <CustomInput
                label="Property Name"
                placeholder="e.g. Summer House"
                value={name}
                onChangeText={setName}
            />

            <CustomSelectBox
                label="Type"
                value={type}
                onChange={setType}
                options={PROPERTY_TYPES}
                placeholder="Select Property Type"
            />

            <CustomInput
                label="Address"
                placeholder="e.g. 123 Main St"
                value={address}
                onChangeText={setAddress}
            />

            <View style={styles.footer}>
                <CustomButton
                    title="Create Property"
                    variant="primary"
                    onPress={() => onSubmit({ name, type, address })}
                    loading={loading}
                    style={styles.button}
                />
                <CustomButton
                    title="Cancel"
                    variant="ghost"
                    onPress={onCancel}
                    style={styles.button}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    form: {
        paddingVertical: spacing.medium,
    },
    title: {
        marginBottom: spacing.large,
        textAlign: 'center',
    },
    footer: {
        marginTop: spacing.medium,
    },
    button: {
        marginBottom: spacing.small,
    }
});
