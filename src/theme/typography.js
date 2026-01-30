import { Platform } from 'react-native';

export const typography = {
    // Fonts will be loaded via expo-font
    // We'll fallback to system fonts initially
    primary: Platform.select({ ios: 'System', android: 'sans-serif' }),
    primaryBold: Platform.select({ ios: 'System', android: 'sans-serif-medium' }), // Approximation

    sizes: {
        caption: 12,
        bodySmall: 14,
        body: 16,
        titleSmall: 18,
        title: 20,
        titleLarge: 24,
        display: 32,
    },

    weights: {
        regular: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
    },

    lineHeights: {
        tight: 1.2,
        normal: 1.5,
        relaxed: 1.75,
    }
};
