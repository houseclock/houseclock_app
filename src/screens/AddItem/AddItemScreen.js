import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { CustomHeader } from '../../components/CustomHeader';
import { ItemForm } from './ItemForm';
import { useProperty } from '../../context/PropertyContext';
import { useRoom } from '../../context/RoomContext';

import { useItems } from '../../context/ItemContext';
// ...
export default function AddItemScreen({ navigation, route }) {
    const { activeProperty } = useProperty();
    const { getRoomsByProperty } = useRoom();
    const { addItem } = useItems();
    const [loading, setLoading] = useState(false);
    const [formKey, setFormKey] = useState(0);

    const propertyRooms = activeProperty ? getRoomsByProperty(activeProperty.id) : [];
    // Map rooms to standard options format { label, value }
    const roomOptions = propertyRooms.map(r => ({ label: r.name, value: r.id }));

    const handleSubmit = (data) => {
        if (!data.name || !data.roomId) {
            alert('Please fill required fields (Name and Room)');
            return;
        }

        setLoading(true);

        const newItem = {
            propertyId: activeProperty.id,
            roomId: data.roomId,
            name: data.name,
            category: data.category,
            purchaseDate: data.date,
            warrantyMonths: data.warrantyMonths,
            image: data.image,
            location: '', // Deprecated but maybe keep defined empty
            notes: '',
        };

        // Artificial delay for UX
        setTimeout(() => {
            addItem(newItem);
            setLoading(false);
            setFormKey(prev => prev + 1); // Reset form state
            navigation.goBack();
        }, 500);
    };

    return (
        <View style={styles.container}>
            <CustomHeader title="New Item" showBack={false} />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.content}>
                    <ItemForm
                        key={formKey}
                        onSubmit={handleSubmit}
                        loading={loading}
                        roomOptions={roomOptions}
                        initialRoomId={route.params?.initialRoomId}
                    />
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: spacing.screenPadding,
    },
});
