import { AnalyticsIcon } from '@/components/icons/AnalyticsIcon';
import { ChatsIcon } from '@/components/icons/ChatsIcon';
import { HistoryIcon } from '@/components/icons/HistoryIcon';
import { HomeIcon } from '@/components/icons/HomeIcon';
import { PaymentsIcon } from '@/components/icons/PaymentsIcon';
import { Tabs } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

const Icons = {};

export default function TabLayout() {
	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: '#FE5900',
				tabBarInactiveTintColor: '#FFFFFF',
				tabBarBackground: () => (
					<View
						style={{
							backgroundColor: '#060503',
							flex: 1,
						}}
					/>
				),
				tabBarLabelStyle: {
					fontSize: 12,
					fontWeight: '400',
				},
				headerShown: false,
			}}>
			<Tabs.Screen
				name="index"
				options={{
					title: 'Home',
					tabBarIcon: ({ color }) => <HomeIcon color={color} />,
				}}
			/>
			<Tabs.Screen
				name="payments"
				options={{
					title: 'Payments',
					tabBarIcon: ({ color }) => <PaymentsIcon color={color} />,
				}}
			/>
			<Tabs.Screen
				name="history"
				options={{
					title: 'History',
					tabBarIcon: ({ color }) => <HistoryIcon color={color} />,
				}}
			/>
			<Tabs.Screen
				name="analytics"
				options={{
					title: 'Analytics',
					tabBarIcon: ({ color }) => <AnalyticsIcon color={color} />,
				}}
			/>
			<Tabs.Screen
				name="chats"
				options={{
					title: 'Chats',
					tabBarIcon: ({ color }) => <ChatsIcon color={color} />,
				}}
			/>
		</Tabs>
	);
}
