import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

interface CustomerCardProps {
    id: string;
    name: string;
    address: string;
    lastService: string;
    status: string;
    image: string;
}

export default function CustomerCard({ id, name, address, lastService, status, image }: CustomerCardProps) {
    return (
        <Link href={`/report/${id}`} asChild>
            <TouchableOpacity className="flex-row items-center bg-white rounded-xl p-3 mb-3 shadow-sm elevation-3">
                <Image source={{ uri: image }} className="w-12 h-12 rounded-full mr-3" />
                <View className="flex-1">
                    <Text className="text-base font-semibold text-gray-800">{name}</Text>
                    <Text className="text-sm text-gray-500 mt-0.5">{address}</Text>
                    <View className="flex-row items-center justify-between mt-1.5 pr-2">
                        <Text className="text-xs text-gray-400">Last Service: {lastService}</Text>
                        <View className={`px-2 py-0.5 rounded-lg ${status === 'Completed' ? 'bg-green-50' : 'bg-red-50'}`}>
                            <Text className={`text-[10px] font-semibold ${status === 'Completed' ? 'text-green-700' : 'text-red-700'}`}>
                                {status}
                            </Text>
                        </View>
                    </View>
                </View>
                <Ionicons name="chevron-forward" size={24} color="#ccc" />
            </TouchableOpacity>
        </Link>
    );
}
