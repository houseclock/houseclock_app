import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl, Image } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { CustomText } from '../../components/CustomText';
import { CustomHeader } from '../../components/CustomHeader';
import { CustomCard } from '../../components/CustomCard';
import { TimelineList } from './TimelineList';
import { useProperty } from '../../context/PropertyContext';
import { useDashboardStats } from '../../services/api_hooks/dashboard_hooks';
import { Feather } from '@expo/vector-icons';

// Components
import { PropertyBottomSheet } from '../PropertySelector/PropertyBottomSheet';
import { StatsOverview } from '../../components/StatsOverview';
import { UrgentAlert } from '../../components/UrgentAlert';
import { QuickActions } from '../../components/QuickActions';

import { useRoom } from '../../context/RoomContext';
import { RoomSelector } from '../../components/RoomSelector';

export default function DashboardScreen({ navigation }) {
    const { activeProperty } = useProperty();
    const { getRoomsByProperty } = useRoom();
    const { stats, tasks, items, loading } = useDashboardStats(activeProperty?.id);
    const [isSheetVisible, setSheetVisible] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [selectedRoomId, setSelectedRoomId] = useState(null);

    const propertyRooms = activeProperty ? getRoomsByProperty(activeProperty.id) : [];

    const displayedItems = selectedRoomId
        ? items.filter(item => item.roomId === selectedRoomId)
        : items;

    // Filter Stats based on selection? User said stats may include room count.
    // For now, keeping stats global property-wide as dashboard summary usually implies whole property.

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        // Simulate refresh
        setTimeout(() => setRefreshing(false), 1000);
    }, []);

    return (
        <View style={styles.container}>
            <CustomHeader
                title={activeProperty?.name || 'Dashboard'}
                onTitlePress={() => setSheetVisible(true)}
            />

            <PropertyBottomSheet
                visible={isSheetVisible}
                onClose={() => setSheetVisible(false)}
            />

            <View style={{ paddingTop: spacing.medium, backgroundColor: colors.background }}>
                <RoomSelector
                    rooms={propertyRooms}
                    selectedRoomId={selectedRoomId}
                    onSelectRoom={setSelectedRoomId}
                    onAddRoom={() => navigation.navigate('AddRoom')}
                />
            </View>

            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            >
                {/* 2. Urgent Alerts */}
                {!selectedRoomId && (
                    <UrgentAlert
                        stats={stats}
                        onPress={() => navigation.navigate('UrgentActions')}
                    />
                )}

                {/* 3. Key Stats */}
                {!selectedRoomId && <StatsOverview stats={stats} />}

                {/* 4. Quick Actions */}
                <QuickActions
                    onAddItem={() => navigation.navigate('Add')}
                    onAddMaintenance={() => navigation.navigate('AddMaintenance')}
                    onViewAll={() => navigation.navigate('Search')}
                />

                {/* 5. Upcoming Maintenance */}
                {!selectedRoomId && (
                    <View style={styles.section}>
                        <CustomText variant="titleSmall" weight="semibold" style={styles.sectionTitle}>
                            Up Next
                        </CustomText>
                        <TimelineList
                            tasks={tasks?.slice(0, 5)} // Show top 5
                            loading={loading}
                            onPressItem={(task) => {
                                if (task.itemId) {
                                    navigation.navigate('ItemDetail', { itemId: task.itemId });
                                }
                            }}
                        />
                    </View>
                )}

                {/* 6. Items Grid */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <CustomText variant="titleSmall" weight="semibold">
                            {selectedRoomId ? 'Room Items' : 'All Items'}
                        </CustomText>
                    </View>

                    <View style={styles.gridContainer}>
                        {displayedItems?.map(item => (
                            <CustomCard
                                key={item.id}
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
                        ))}
                        {displayedItems.length === 0 && (
                            <CustomText color={colors.textSecondary} style={{ fontStyle: 'italic', padding: 8 }}>
                                No items in this room yet.
                            </CustomText>
                        )}
                    </View>
                </View>

            </ScrollView>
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
        paddingTop: 0, // spacing.medium,
    },
    subHeader: {
        marginBottom: spacing.medium,
        marginTop: -spacing.small,
        textAlign: 'center',
    },
    section: {
        marginBottom: spacing.xl,
    },
    sectionTitle: {
        marginBottom: spacing.medium,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.medium,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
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
    }
});
