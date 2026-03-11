import { auth } from '@/firebaseConfig';
import { useRouter } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, SafeAreaView, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!username || !password) {
            Alert.alert('Error', 'Please enter both username and password.');
            return;
        }

        setLoading(true);
        try {
            // Construct email from username
            // Assuming a standard domain for all technicians
            const email = `${username}@aquatrack.com`;

            await signInWithEmailAndPassword(auth, email, password);
            // Router redirection is handled in _layout.tsx via SessionContext
        } catch (error: any) {
            console.error('Login failed:', error);
            let errorMessage = 'Login failed. Please check your credentials.';
            if (error.code === 'auth/invalid-email') {
                errorMessage = 'Invalid username format.';
            } else if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
                errorMessage = 'Invalid username or password.';
            } else if (error.code === 'auth/too-many-requests') {
                errorMessage = 'Too many failed attempts. Please try again later.';
            }
            Alert.alert('Login Error', errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <View className="flex-1 p-8 justify-center">
                <Text className="text-3xl font-bold text-center mb-10 text-gray-900">
                    Technician Login
                </Text>

                <View className="space-y-4">
                    <View>
                        <Text className="text-gray-700 mb-2 font-medium">Username</Text>
                        <TextInput
                            className="bg-gray-50 border border-gray-300 rounded-lg p-4 text-gray-900"
                            placeholder="Enter your username"
                            value={username}
                            onChangeText={setUsername}
                            autoCapitalize="none"
                        />
                        <Text className="text-xs text-gray-400 mt-1 ml-1">
                            (Will login as {username ? `${username}@aquatrack.com` : 'username@aquatrack.com'})
                        </Text>
                    </View>

                    <View>
                        <Text className="text-gray-700 mb-2 font-medium">Password</Text>
                        <TextInput
                            className="bg-gray-50 border border-gray-300 rounded-lg p-4 text-gray-900"
                            placeholder="Enter your password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />
                    </View>

                    <TouchableOpacity
                        className={`bg-blue-600 p-4 rounded-lg mt-6 ${loading ? 'opacity-70' : ''}`}
                        onPress={handleLogin}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color="white" />
                        ) : (
                            <Text className="text-white text-center font-bold text-lg">Sign In</Text>
                        )}
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}
