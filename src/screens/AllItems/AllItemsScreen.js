import React, { useState, useCallback } from 'react';
import { View, StyleSheet, FlatList, Image, RefreshControl } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { CustomInput } from '../../components/CustomInput';
import { CustomHeader } from '../../components/CustomHeader';
import { CustomText } from '../../components/CustomText';
import { CustomCard } from '../../components/CustomCard';
import { useProperty } from '../../context/PropertyContext';
import { useRoom } from '../../context/RoomContext';
import { useFetchItems } from '../../services/api_hooks/item_hooks';
import { RoomSelector } from '../../components/RoomSelector'; // Moved from Dashboard
import { FloatingActionButton } from '../../components/FloatingActionButton';
import { Feather } from '@expo/vector-icons';

export default function AllItemsScreen({ navigation }) {
    const { activeProperty } = useProperty();
    const { getRoomsByProperty } = useRoom();
    const { items, loading, refresh } = useFetchItems(activeProperty?.id);
    const [query, setQuery] = useState('');
    const [refreshing, setRefreshing] = useState(false);
    const [selectedRoomId, setSelectedRoomId] = useState(null);

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        await refresh();
        setRefreshing(false);
    }, [refresh]);

    const propertyRooms = activeProperty ? getRoomsByProperty(activeProperty.id) : [];

    // Filter by Room AND Query
    const filteredItems = items.filter(item => {
        const matchesRoom = selectedRoomId ? item.roomId === selectedRoomId : true;
        const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase()) ||
            item.category.toLowerCase().includes(query.toLowerCase());
        return matchesRoom && matchesQuery;
    });

    return (
        <View style={styles.container}>
            <CustomHeader
                title="All Items"
            />

            <View style={{ backgroundColor: colors.background }}>
                <View style={styles.searchContainer}>
                    <CustomInput
                        placeholder="Search items..."
                        value={query}
                        onChangeText={setQuery}
                        style={{ marginBottom: 0 }}
                    />
                </View>
                <View style={styles.roomSelectorContainer}>
                    <RoomSelector
                        rooms={propertyRooms}
                        selectedRoomId={selectedRoomId}
                        onSelectRoom={setSelectedRoomId}
                        onAddRoom={() => navigation.navigate('AddRoom')}
                    />
                </View>
            </View>

            <FlatList
                data={filteredItems}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                numColumns={2}
                columnWrapperStyle={styles.rowWrapper} // For grid layout if we want grid
                // Switching to Grid as discovered in dashboard? Dashboard used Grid. 
                // User said "List all items". FlatList with grid styling is what Dashboard used.
                // Let's stick to Grid for "Discovery" feel, or List for "Management"? 
                // Dashboard had nice cards. Let's reuse that look.
                renderItem={({ item }) => (
                    <CustomCard
                        style={styles.gridItem}
                        onPress={() => navigation.navigate('ItemDetail', { itemId: item.id })}
                        padding={false}
                    >
                        {item.image ? (
                            <Image source={{ uri: item.image }} style={styles.itemImage} />
                        ) : (
                            <View style={styles.placeholderImage}>
                                <Feather name="image" size={24} color={colors.textTertiary} />
                            </View>
                        )}
                        <View style={styles.itemContent}>
                            <CustomText weight="medium" numberOfLines={1}>{item.name}</CustomText>
                            <CustomText variant="caption" color={colors.textSecondary}>{item.category}</CustomText>
                        </View>
                    </CustomCard>
                )}
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <CustomText color={colors.textSecondary}>No items found.</CustomText>
                    </View>
                }
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.primary} />
                }
            />

            <FloatingActionButton
                onPress={() => navigation.navigate('Add', { initialRoomId: selectedRoomId })}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    searchContainer: {
        paddingHorizontal: spacing.screenPadding,
        paddingTop: spacing.medium,
        paddingBottom: spacing.small,
    },
    roomSelectorContainer: {
        marginBottom: spacing.small,
        marginTop: spacing.small,
    },
    list: {
        padding: spacing.screenPadding,
    },
    rowWrapper: {
        justifyContent: 'space-between',
    },
    gridItem: {
        width: '48%',
        marginBottom: spacing.medium,
        overflow: 'hidden',
    },
    itemImage: {
        width: '100%',
        height: 120,
        backgroundColor: colors.surfaceVariant,
    },
    placeholderImage: {
        width: '100%',
        height: 120,
        backgroundColor: colors.surfaceVariant,
        justifyContent: 'center',
        alignItems: 'center',
    },
    itemContent: {
        padding: spacing.small,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: spacing.xl,
    }
});
