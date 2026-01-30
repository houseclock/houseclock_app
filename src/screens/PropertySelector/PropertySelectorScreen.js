import React from 'react';
import { View, FlatList, StyleSheet, SafeAreaView, Dimensions } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { CustomText } from '../../components/CustomText';
import { PropertyCard } from './PropertyCard';
import { useFetchProperties } from '../../services/api_hooks/property_hooks';
import { useProperty } from '../../context/PropertyContext';

export default function PropertySelectorScreen({ navigation }) {
    const { properties, loading } = useFetchProperties();
    const { selectProperty, activePropertyId } = useProperty();

    const handleSelect = (property) => {
        selectProperty(property.id);
        navigation.replace('MainTabs');
    };

    const renderHeader = () => (
        <View style={styles.header}>
            <CustomText variant="display" weight="bold" style={styles.title}>
                Welcome Home
            </CustomText>
            <CustomText variant="body" color={colors.textSecondary}>
                Select a property to manage
            </CustomText>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <FlatList
                data={properties}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <PropertyCard
                        property={item}
                        onPress={() => handleSelect(item)}
                        isActive={activePropertyId === item.id}
                    />
                )}
                ListHeaderComponent={renderHeader}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    listContent: {
        padding: spacing.screenPadding,
    },
    header: {
        marginTop: spacing.large,
        marginBottom: spacing.xl,
    },
    title: {
        marginBottom: spacing.small,
    }
});
