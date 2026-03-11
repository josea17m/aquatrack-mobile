import { Customer, CustomerService } from '@/services/CustomerService';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, SafeAreaView, ScrollView, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ReportScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [customer, setCustomer] = useState<Customer | null>(null);
    const [loading, setLoading] = useState(true);

    const [readings, setReadings] = useState({
        ph: '',
        chlorine: '',
        alkalinity: '',
        salt: '',
    });

    const [tasks, setTasks] = useState({
        skim: false,
        vacuum: false,
        brush: false,
        emptyBaskets: false,
        backwash: false,
    });

    const [notes, setNotes] = useState('');

    useEffect(() => {
        const fetchCustomer = async () => {
            if (typeof id === 'string') {
                const data = await CustomerService.getCustomerById(id);
                setCustomer(data);
            }
            setLoading(false);
        };
        fetchCustomer();
    }, [id]);

    const handleSubmit = () => {
        console.log({ customerId: id, readings, tasks, notes });
        Alert.alert('Success', 'Report submitted successfully!', [
            { text: 'OK', onPress: () => router.back() }
        ]);
    };

    if (loading) {
        return (
            <View className="flex-1 justify-center items-center bg-gray-50">
                <ActivityIndicator size="large" color="#007bff" />
            </View>
        );
    }

    if (!customer) {
        return (
            <View className="flex-1 items-center justify-center bg-gray-50">
                <Text className="text-gray-500">Customer not found</Text>
                <TouchableOpacity onPress={() => router.back()} className="mt-4">
                    <Text className="text-blue-500">Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
            <View className="flex-row items-center p-4 bg-white border-b border-gray-100">
                <TouchableOpacity onPress={() => router.back()} className="mr-4">
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <View>
                    <Text className="text-lg font-bold text-gray-800">New Report</Text>
                    <Text className="text-sm text-gray-500">{customer.name}</Text>
                </View>
            </View>

            <ScrollView className="flex-1" contentContainerStyle={{ padding: 16, paddingBottom: 40 }}>
                <View className="bg-white rounded-xl p-4 mb-4 shadow-sm">
                    <Text className="text-base font-semibold text-gray-800 mb-3">Chemical Readings</Text>
                    <View className="flex-row gap-3 mb-3">
                        <View className="flex-1">
                            <Text className="text-xs text-gray-500 mb-1">pH</Text>
                            <TextInput
                                className="border border-gray-200 rounded-lg p-2.5 text-base bg-gray-50"
                                placeholder="7.4"
                                keyboardType="numeric"
                                value={readings.ph}
                                onChangeText={(text) => setReadings({ ...readings, ph: text })}
                            />
                        </View>
                        <View className="flex-1">
                            <Text className="text-xs text-gray-500 mb-1">Chlorine (ppm)</Text>
                            <TextInput
                                className="border border-gray-200 rounded-lg p-2.5 text-base bg-gray-50"
                                placeholder="3.0"
                                keyboardType="numeric"
                                value={readings.chlorine}
                                onChangeText={(text) => setReadings({ ...readings, chlorine: text })}
                            />
                        </View>
                    </View>
                    <View className="flex-row gap-3">
                        <View className="flex-1">
                            <Text className="text-xs text-gray-500 mb-1">Alkalinity</Text>
                            <TextInput
                                className="border border-gray-200 rounded-lg p-2.5 text-base bg-gray-50"
                                placeholder="100"
                                keyboardType="numeric"
                                value={readings.alkalinity}
                                onChangeText={(text) => setReadings({ ...readings, alkalinity: text })}
                            />
                        </View>
                        <View className="flex-1">
                            <Text className="text-xs text-gray-500 mb-1">Salt (ppm)</Text>
                            <TextInput
                                className="border border-gray-200 rounded-lg p-2.5 text-base bg-gray-50"
                                placeholder="3000"
                                keyboardType="numeric"
                                value={readings.salt}
                                onChangeText={(text) => setReadings({ ...readings, salt: text })}
                            />
                        </View>
                    </View>
                </View>

                <View className="bg-white rounded-xl p-4 mb-4 shadow-sm">
                    <Text className="text-base font-semibold text-gray-800 mb-3">Services Performed</Text>
                    {Object.entries(tasks).map(([key, value]) => (
                        <View key={key} className="flex-row justify-between items-center py-2 border-b border-gray-100 last:border-0">
                            <Text className="text-base text-gray-700">{key.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}</Text>
                            <Switch
                                value={value}
                                onValueChange={(newValue) => setTasks({ ...tasks, [key]: newValue })}
                                trackColor={{ false: '#767577', true: '#81b0ff' }}
                                thumbColor={value ? '#007bff' : '#f4f3f4'}
                            />
                        </View>
                    ))}
                </View>

                <View className="bg-white rounded-xl p-4 mb-4 shadow-sm">
                    <Text className="text-base font-semibold text-gray-800 mb-3">Notes</Text>
                    <TextInput
                        className="border border-gray-200 rounded-lg p-3 text-base bg-gray-50 h-24"
                        placeholder="Add any notes here..."
                        multiline
                        textAlignVertical="top"
                        value={notes}
                        onChangeText={setNotes}
                    />
                </View>

                <TouchableOpacity className="bg-blue-500 rounded-xl p-4 items-center mt-2" onPress={handleSubmit}>
                    <Text className="text-white text-base font-bold">Submit Report</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}
