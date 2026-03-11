import CustomerCard from '@/components/CustomerCard';
import { Customer, CustomerService } from '@/services/CustomerService';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, SafeAreaView, Text, View } from 'react-native';

import { useSession } from '@/context/SessionContext';

export default function HomeScreen() {
  const { user } = useSession();
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchCustomers = async () => {
    try {
      const data = await CustomerService.getCustomers(user?.uid);
      setCustomers(data);
    } catch (error) {
      console.error('Failed to fetch customers', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchCustomers();
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-gray-50 justify-center items-center">
        <ActivityIndicator size="large" color="#007bff" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="p-5 bg-white border-b border-gray-100">
        <Text className="text-2xl font-bold text-gray-900">My Route</Text>
        <Text className="text-sm text-gray-500 mt-1">{customers.length} Customers Today</Text>
      </View>
      <FlatList
        data={customers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CustomerCard
            id={item.id}
            name={item.name}
            address={item.address}
            lastService={item.lastService}
            status={item.status}
            image={item.image || ''}
          />
        )}
        contentContainerStyle={{ padding: 16 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center mt-10">
            <Text className="text-gray-500">No customers found.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
