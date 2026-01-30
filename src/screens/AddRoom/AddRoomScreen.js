import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { CustomHeader } from '../../components/CustomHeader';
import { CustomInput } from '../../components/CustomInput';
import { CustomButton } from '../../components/CustomButton';
import { CustomText } from '../../components/CustomText';
import { useProperty } from '../../context/PropertyContext';
import { useRoom } from '../../context/RoomContext';
import { Feather } from '@expo/vector-icons';

const ROOM_TYPES = [
    { label: 'Living Room', icon: 'tv' },
    { label: 'Bedroom', icon: 'moon' },
    { label: 'Kitchen', icon: 'coffee' },
    { label: 'Bathroom', icon: 'droplet' },
    { label: 'Office', icon: 'monitor' },
    { label: 'Garage', icon: 'truck' },
    { label: 'Outdoor', icon: 'sun' },
    { label: 'Utility', icon: 'tool' },
    { label: 'Other', icon: 'square' },
];

export default function AddRoomScreen({ navigation }) {
    const { activeProperty } = useProperty();
    const { addRoom } = useRoom();
    const [name, setName] = useState('');
    const [selectedType, setSelectedType] = useState(ROOM_TYPES[0]);

    const handleSave = () => {
        if (!name) return;

        addRoom({
            propertyId: activeProperty.id,
            name,
            type: selectedType.label,
            icon: selectedType.icon
        });

        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <CustomHeader title="Add Room" showBack />

            <View style={styles.content}>
                <CustomInput
                    label="Room Name"
                    placeholder="e.g. Guest Bedroom"
                    value={name}
                    onChangeText={setName}
                />

                <CustomText variant="body" weight="medium" style={styles.label}>Room Type</CustomText>
                <View style={styles.grid}>
                    {ROOM_TYPES.map(type => (
                        <TouchableOpacity
                            key={type.label}
                            style={[
                                styles.typeCard,
                                selectedType.label === type.label && styles.activeTypeCard
                            ]}
                            onPress={() => setSelectedType(type)}
                        >
                            <Feather
                                name={type.icon}
                                size={24}
                                color={selectedType.label === type.label ? colors.textInverse : colors.textSecondary}
                            />
                            <CustomText
                                variant="caption"
                                style={{ marginTop: 8 }}
                                color={selectedType.label === type.label ? colors.textInverse : colors.textPrimary}
                            >
                                {type.label}
                            </CustomText>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.footer}>
                    <CustomButton title="Create Room" onPress={handleSave} />
                </View>
            </View>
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
        flex: 1,
    },
    label: {
        marginBottom: spacing.small,
        marginTop: spacing.medium,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.small,
    },
    typeCard: {
        width: '30%',
        aspectRatio: 1,
        backgroundColor: colors.surface,
        borderRadius: spacing.borderRadius.medium,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
    },
    activeTypeCard: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    footer: {
        marginTop: spacing.large,
    }
});
