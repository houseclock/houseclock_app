import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { CustomHeader } from '../components/CustomHeader';
import { CustomText } from '../components/CustomText';
import { Feather } from '@expo/vector-icons';

const SettingsItem = ({ icon, title, subtitle, onPress }) => (
    <TouchableOpacity style={styles.item} onPress={onPress}>
        <View style={styles.iconBox}>
            <Feather name={icon} size={20} color={colors.primary} />
        </View>
        <View style={styles.content}>
            <CustomText variant="body" weight="medium">{title}</CustomText>
            {subtitle && <CustomText variant="caption" color={colors.textSecondary}>{subtitle}</CustomText>}
        </View>
        <Feather name="chevron-right" size={20} color={colors.textTertiary} />
    </TouchableOpacity>
);

export default function SettingsScreen({ navigation }) {
    return (
        <View style={styles.container}>
            <CustomHeader title="Settings" />
            <View style={styles.section}>
                <SettingsItem
                    icon="home"
                    title="Switch Property"
                    subtitle="Manage a different home"
                    onPress={() => navigation.navigate('PropertySelector')}
                />
                <SettingsItem
                    icon="user"
                    title="Account"
                    subtitle="Manage profile"
                    onPress={() => { }}
                />
                <SettingsItem
                    icon="bell"
                    title="Notifications"
                    subtitle="Reminder settings"
                    onPress={() => { }}
                />
            </View>

            <View style={styles.section}>
                <CustomText variant="caption" color={colors.textTertiary} style={styles.version}>
                    Houseclock v1.0.0 (Expo)
                </CustomText>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    section: {
        paddingTop: spacing.large,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: spacing.screenPadding,
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.divider,
    },
    iconBox: {
        width: 32,
        alignItems: 'center',
    },
    content: {
        flex: 1,
        marginLeft: spacing.small,
    },
    version: {
        textAlign: 'center',
        marginTop: spacing.xl,
    }
});
