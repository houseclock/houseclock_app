
import React, { useState } from 'react';
import { View, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { CustomText } from '../../components/CustomText';
import { CustomButton } from '../../components/CustomButton';
import { colors } from '../../theme/colors';
import { useTheme } from '@react-navigation/native';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, signUp } = useAuth();
    const theme = useTheme();
    // Ensure we have correct color object if theme context is different or simple object
    // Assuming colors is a simple object based on previous file reads, but let's be safe.
    // Actually, in AppNavigator it imported colors from ../theme/colors. 
    // Let's use a simple TextInput for now or checking if there is a custom Input component.
    // I'll check for a CustomInput component in a moment, but for now I'll use basic TextInput if not sure, 
    // or better, I should read components folder. I saw components in previous ls.

    // For now I'll use standard TextInput to be safe and simple, wrapping it to look good.

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        setLoading(true);
        try {
            await login(email, password);
        } catch (error) {
            Alert.alert('Login Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSignUp = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        setLoading(true);
        try {
            await signUp(email, password);
            Alert.alert('Success', 'Check your email for the confirmation link!');
        } catch (error) {
            Alert.alert('Sign Up Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    const { TextInput } = require('react-native');

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <CustomText variant="display" style={styles.title}>HouseClock</CustomText>
                <CustomText variant="body" style={styles.subtitle}>Sign in to continue</CustomText>
            </View>

            <View style={styles.form}>
                <View style={styles.inputContainer}>
                    <CustomText variant="label">Email</CustomText>
                    <TextInput
                        style={styles.input}
                        placeholder="email@address.com"
                        placeholderTextColor={colors.gray || '#999'}
                        value={email}
                        onChangeText={setEmail}
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />
                </View>

                <View style={styles.inputContainer}>
                    <CustomText variant="label">Password</CustomText>
                    <TextInput
                        style={styles.input}
                        placeholder="Password"
                        placeholderTextColor={colors.gray || '#999'}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                    />
                </View>

                {loading ? (
                    <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 20 }} />
                ) : (
                    <>
                        <CustomButton title="Login" onPress={handleLogin} style={styles.button} />
                        <CustomButton
                            title="Sign Up"
                            onPress={handleSignUp}
                            variant="outline"
                            style={styles.button}
                        />
                    </>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        backgroundColor: colors.background || '#fff', // Fallback
        justifyContent: 'center',
    },
    header: {
        marginBottom: 48,
        alignItems: 'center',
    },
    title: {
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        opacity: 0.7,
        textAlign: 'center',
    },
    form: {
        width: '100%',
    },
    inputContainer: {
        marginBottom: 20,
    },
    input: {
        height: 50,
        borderWidth: 1,
        borderColor: colors.border || '#e0e0e0',
        borderRadius: 8,
        paddingHorizontal: 16,
        fontSize: 16,
        color: colors.text || '#000',
        marginTop: 8,
        backgroundColor: colors.surface || '#f9f9f9',
    },
    button: {
        marginTop: 16,
    }
});

export default LoginScreen;
