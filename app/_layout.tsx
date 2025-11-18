import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

const RootLayout = () => {
	return (
		<>
			<Stack>
				<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
				<Stack.Screen name="notifications" options={{ title: 'Notifications' }} />
			</Stack>
			<StatusBar style="auto" />
		</>
	);
};
export default RootLayout;
