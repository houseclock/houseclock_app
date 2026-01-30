import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { CustomText } from './CustomText';
import { Feather } from '@expo/vector-icons';

export const RoomSelector = ({ rooms, selectedRoomId, onSelectRoom, onAddRoom }) => {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.container}
        >
            {/* "All" Option */}
            <TouchableOpacity
                style={[
                    styles.roomChip,
                    !selectedRoomId && styles.activeChip
                ]}
                onPress={() => onSelectRoom(null)}
            >
                <Feather
                    name="grid"
                    size={16}
                    color={!selectedRoomId ? colors.textInverse : colors.textSecondary}
                    style={styles.icon}
                />
                <CustomText
                    variant="bodySmall"
                    color={!selectedRoomId ? colors.textInverse : colors.textPrimary}
                    weight={!selectedRoomId ? 'bold' : 'medium'}
                >
                    All
                </CustomText>
            </TouchableOpacity>

            {rooms.map(room => (
                <TouchableOpacity
                    key={room.id}
                    style={[
                        styles.roomChip,
                        selectedRoomId === room.id && styles.activeChip
                    ]}
                    onPress={() => onSelectRoom(room.id)}
                >
                    <Feather
                        name={room.icon || 'square'}
                        size={16}
                        color={selectedRoomId === room.id ? colors.textInverse : colors.textSecondary}
                        style={styles.icon}
                    />
                    <CustomText
                        variant="bodySmall"
                        color={selectedRoomId === room.id ? colors.textInverse : colors.textPrimary}
                        weight={selectedRoomId === room.id ? 'bold' : 'medium'}
                    >
                        {room.name}
                    </CustomText>
                </TouchableOpacity>
            ))}

            {/* Add Room Button */}
            <TouchableOpacity style={styles.addChip} onPress={onAddRoom}>
                <Feather name="plus" size={16} color={colors.primary} />
                <CustomText variant="bodySmall" color={colors.primary} weight="medium" style={{ marginLeft: 4 }}>
                    Add
                </CustomText>
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: spacing.screenPadding,
        paddingBottom: spacing.medium,
        gap: spacing.small,
    },
    roomChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: colors.surface,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: colors.border,
    },
    activeChip: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    addChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 16,
        backgroundColor: colors.surfaceSubtle,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'transparent', // dashed?
    },
    icon: {
        marginRight: 6,
    }
});
