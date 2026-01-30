import React from 'react';
import { View, StyleSheet, TouchableOpacity, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { CustomText } from './CustomText';
import { colors } from '../theme/colors';
import { spacing } from '../theme/spacing';
import { Feather } from '@expo/vector-icons';

export const CustomImagePicker = ({ value, onChange, label = "Add Image" }) => {
    const pickImage = async () => {
        // No permissions request is necessary for launching the image library
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            onChange(result.assets[0].uri);
        }
    };

    const removeImage = () => {
        onChange(null);
    };

    return (
        <View style={styles.container}>
            {value ? (
                <View style={styles.imageContainer}>
                    <Image source={{ uri: value }} style={styles.image} />
                    <TouchableOpacity style={styles.removeButton} onPress={removeImage}>
                        <Feather name="x" size={16} color={colors.white} />
                    </TouchableOpacity>
                </View>
            ) : (
                <TouchableOpacity style={styles.placeholder} onPress={pickImage}>
                    <Feather name="camera" size={24} color={colors.primary} />
                    <CustomText variant="caption" color={colors.primary} style={styles.label}>
                        {label}
                    </CustomText>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: spacing.medium,
    },
    placeholder: {
        height: 120,
        backgroundColor: colors.surface,
        borderRadius: spacing.borderRadius.medium,
        borderWidth: 1,
        borderColor: colors.border,
        borderStyle: 'dashed',
        justifyContent: 'center',
        alignItems: 'center',
    },
    label: {
        marginTop: spacing.small,
    },
    imageContainer: {
        height: 200,
        borderRadius: spacing.borderRadius.medium,
        overflow: 'hidden',
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    removeButton: {
        position: 'absolute',
        top: spacing.small,
        right: spacing.small,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 12,
        padding: 4,
    }
});
