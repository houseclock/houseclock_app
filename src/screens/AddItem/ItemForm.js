import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { CustomInput } from '../../components/CustomInput';
import { CustomButton } from '../../components/CustomButton';
import { CustomText } from '../../components/CustomText';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { CustomSelectBox } from '../../components/CustomSelectBox';
import { CustomDatePicker } from '../../components/CustomDatePicker';
import { CustomImagePicker } from '../../components/CustomImagePicker';

const CATEGORIES = [
    { label: 'Appliances', value: 'Appliances' },
    { label: 'Electronics', value: 'Electronics' },
    { label: 'Furniture', value: 'Furniture' },
    { label: 'Structure', value: 'Structure' },
    { label: 'Other', value: 'Other' },
];

export const ItemForm = ({ onSubmit, loading, roomOptions, initialRoomId }) => {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [roomId, setRoomId] = useState(initialRoomId || '');
    const [date, setDate] = useState('');
    const [warrantyMonths, setWarrantyMonths] = useState('');
    const [image, setImage] = useState(null);

    return (
        <View style={styles.form}>
            <CustomImagePicker
                value={image}
                onChange={setImage}
            />

            <CustomInput
                label="Item Name"
                placeholder="e.g. Living Room TV"
                value={name}
                onChangeText={setName}
            />

            <CustomSelectBox
                label="Room / Area"
                value={roomId}
                onChange={setRoomId}
                options={roomOptions}
                placeholder="Select Room"
            />

            <CustomSelectBox
                label="Category"
                value={category}
                onChange={setCategory}
                options={CATEGORIES}
                placeholder="Select Category"
            />

            <CustomDatePicker
                label="Purchase Date"
                value={date}
                onChange={setDate}
                placeholder="Select Date"
            />

            <CustomInput
                label="Warranty Period (Months)"
                placeholder="e.g. 12"
                value={warrantyMonths}
                onChangeText={setWarrantyMonths}
                keyboardType="numeric"
            />

            <View style={styles.footer}>
                <CustomButton
                    title="Add Item"
                    variant="primary"
                    onPress={() => onSubmit({ name, roomId, category, date, warrantyMonths, image })}
                    loading={loading}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    form: {
        paddingVertical: spacing.medium,
    },
    footer: {
        marginTop: spacing.large,
    }
});
