import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { CustomInput } from '../components/CustomInput';
import { CustomHeader } from '../components/CustomHeader';
import { CustomText } from '../components/CustomText';
import { CustomCard } from '../components/CustomCard';
import { useProperty } from '../context/PropertyContext';
import { useFetchItems } from '../services/api_hooks/item_hooks';
import { Feather } from '@expo/vector-icons';

export default function SearchScreen({ navigation }) {
    const { activeProperty } = useProperty();
    const { items, loading } = useFetchItems(activeProperty?.id);
    const [query, setQuery] = useState('');

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <View style={styles.container}>
            <CustomHeader title="Search" />
            <View style={styles.searchContainer}>
                <CustomInput
                    placeholder="Search items..."
                    value={query}
                    onChangeText={setQuery}
                    style={{ marginBottom: 0 }}
                />
            </View>

            <FlatList
                data={filteredItems}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <CustomCard
                        style={styles.itemCard}
                        onPress={() => navigation.navigate('ItemDetail', { itemId: item.id })}
                    >
                        <View>
                            <CustomText variant="body" weight="medium">{item.name}</CustomText>
                            <CustomText variant="caption" color={colors.textSecondary}>{item.category} • {item.location}</CustomText>
                        </View>
                        <Feather name="chevron-right" size={20} color={colors.textTertiary} />
                    </CustomCard>
                )}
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
        padding: spacing.screenPadding,
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    list: {
        padding: spacing.screenPadding,
    },
    itemCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    }
});
