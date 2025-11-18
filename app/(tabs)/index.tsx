import Button from '@/components/Button';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ImageBackground, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const buttons = [
	{ name: 'Travel', icon: require('@/assets/images/icon 1.png') },
	{ name: 'Delivery', icon: require('@/assets/images/icon 2.png') },
	{ name: 'Bonuses', icon: require('@/assets/images/icon 3.png') },
	{ name: 'Support', icon: require('@/assets/images/icon 4.png') },
];

const Home = () => {
	const router = useRouter();
	const handleNavigationNotification = () => {
		router.push('/notifications');
	};

	return (
		<SafeAreaView style={styles.page}>
			<View style={styles.header}>
				<Pressable style={styles.headerAvatar} onPress={handleNavigationNotification}>
					<Image style={styles.headerAvatarImage} source={require('@/assets/images/Avatar.png')} />
					<View style={styles.headerUser}>
						<Text style={styles.headerUserText}>Charlotte</Text>
						<Image source={require('@/assets/images/rigth.png')} />
					</View>
				</Pressable>
				<Pressable style={styles.qrCode}>
					<Image source={require('@/assets/images/Actions.png')} />
				</Pressable>
			</View>
			<View style={styles.buttons}>
				{buttons.map((item) => (
					<Button icon={item.icon} key={item.name}>
						{item.name}
					</Button>
				))}
			</View>
			<View style={styles.cards}>
				<ImageBackground source={require('@/assets/images/Card.png')} style={styles.cardWrapper}>
					<View style={styles.card}>
						<Image source={require('@/assets/images/Mastercard.png')} />
						<View>
							<Text style={styles.cardMoney}>$4,098.12</Text>
							<View style={styles.cardInfo}>
								<Text style={styles.cardType}>Debit</Text>
								<Text style={styles.cardNumber}>•• 4385</Text>
							</View>
						</View>
					</View>
				</ImageBackground>
				<ImageBackground source={require('@/assets/images/Card2.png')} style={styles.cardWrapper}>
					<View style={styles.card}>
						<Image source={require('@/assets/images/Mastercard.png')} />
						<View>
							<Text style={styles.cardMoney}>$14.71</Text>
							<View style={styles.cardInfo}>
								<Text style={styles.cardType}>Virtual</Text>
								<Text style={styles.cardNumber}>•• 9081</Text>
							</View>
						</View>
					</View>
				</ImageBackground>
				<View style={styles.cardAdd}>
					<Image source={require('@/assets/images/plus.png')} />
				</View>
			</View>
			<View style={styles.actions}>
				<View style={styles.progress}>
					<View style={styles.progressTitle}>
						<View style={styles.progressTextWrapper}>
							<Text style={styles.progressText}>Expenses in </Text>
							<Text style={[styles.progressText, { color: '#FE5900' }]}>June</Text>
						</View>
						<Text style={styles.progressMoney}>$5,091</Text>
					</View>
					<View style={styles.progressBar}>
						<View style={[styles.progressBarItem, { backgroundColor: '#CC3F02', flex: 4 }]}></View>
						<View style={[styles.progressBarItem, { backgroundColor: '#FE5900', flex: 3 }]}></View>
						<View style={[styles.progressBarItem, { backgroundColor: '#FF9332', flex: 3 }]}></View>
						<View style={[styles.progressBarItem, { backgroundColor: '#FFD8A5', flex: 2 }]}></View>
					</View>
				</View>
				<View style={styles.actionsDays}>
					<View style={styles.actionsDay}>
						<Text style={styles.actionsDayTitle}>Today</Text>
						<View style={styles.actionsDayList}>
							<View style={styles.action}>
								<View style={styles.actionUser}>
									<Image source={require('@/assets/images/user1.png')} />
									<View style={styles.actionUserText}>
										<Text style={styles.actionUserName}>Matthew Billson</Text>
										<View>
											<View />
											<Text style={styles.actionUserType}>Money Transfer</Text>
										</View>
									</View>
								</View>
								<View style={styles.actionInfo}>
									<Text style={styles.actionMoney}>$56.19</Text>
									<Text style={styles.actionDate}>Jun 9, 12:08</Text>
								</View>
							</View>
						</View>
					</View>
					<View style={styles.actionsDay}>
						<Text style={styles.actionsDayTitle}>Yesterday</Text>
						<View style={styles.actionsDayList}>
							<View style={styles.action}>
								<View style={styles.actionUser}>
									<Image source={require('@/assets/images/user2.png')} />
									<View style={styles.actionUserText}>
										<Text style={styles.actionUserName}>Starbucks</Text>
										<View style={styles.actionUserTypeWrapper}>
											<View style={styles.actionUserTypeNew} />
											<Text style={styles.actionUserType}>Food</Text>
										</View>
									</View>
								</View>
								<View style={styles.actionInfo}>
									<Text style={styles.actionMoney}>$122.47</Text>
									<Text style={styles.actionDate}>Jun 8, 19:21</Text>
								</View>
							</View>
						</View>
					</View>
				</View>
			</View>
		</SafeAreaView>
	);
};

const styles = StyleSheet.create({
	page: {
		flex: 1,
		gap: 24,
		backgroundColor: '#060503',
		padding: 16,
		paddingTop: 0,
	},
	header: {
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	headerAvatar: {
		display: 'flex',
		flexDirection: 'row',
		alignItems: 'center',
		gap: 12,
	},
	headerAvatarImage: {
		width: 36,
		height: 36,
	},
	headerUser: {
		display: 'flex',
		flexDirection: 'row',
		alignItems: 'center',
		gap: 8,
	},
	headerUserText: {
		fontSize: 16,
		color: '#ffffff',
	},
	qrCode: {
		width: 40,
		height: 40,
	},
	buttons: {
		width: '100%',
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'space-between',
		gap: 24,
	},
	cards: {
		maxHeight: 98,
		display: 'flex',
		flexDirection: 'row',
		gap: 8,
	},
	cardWrapper: {
		flex: 3,
		padding: 12,

		borderRadius: 16,
		overflow: 'hidden',
	},
	card: {
		display: 'flex',
		gap: 13,
	},
	cardText: {
		display: 'flex',
		gap: 6,
	},
	cardMoney: {
		fontSize: 18,
		fontWeight: '600',
		color: '#ffffff',
	},
	cardInfo: {
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	cardType: {
		fontSize: 14,
		fontWeight: '400',
		color: '#ffffff',
	},
	cardNumber: {
		fontSize: 14,
		fontWeight: '400',
		color: '#ffffff',
	},
	cardAdd: {
		flex: 1,
		backgroundColor: '#0F0F0F',
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		borderRadius: 16,
	},
	actions: {
		display: 'flex',
		gap: 32,
	},

	progress: {
		display: 'flex',
		gap: 16,
	},
	progressTitle: {
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'space-between',
	},
	progressTextWrapper: {
		display: 'flex',
		flexDirection: 'row',
	},
	progressText: {
		fontSize: 21,
		fontWeight: '500',
		color: '#FFFFFF',
	},
	progressMoney: {
		fontSize: 18,
		fontWeight: '400',
		color: '#AEAEAE',
	},
	progressBar: {
		display: 'flex',
		flexDirection: 'row',
		gap: 2,
	},
	progressBarItem: {
		height: 8,
		borderRadius: 3,
	},

	actionsDays: {
		display: 'flex',
		gap: 24,
	},

	actionsDay: {
		display: 'flex',
		gap: 10,
	},

	actionsDayTitle: {
		fontSize: 16,
		fontWeight: '500',
		color: '#FFFFFF',
	},

	actionsDayList: {
		display: 'flex',
		gap: 4,
	},
	action: {
		padding: 16,
		backgroundColor: '#0F0F0F',
		borderRadius: 16,
		display: 'flex',
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},

	actionUser: {
		display: 'flex',
		flexDirection: 'row',
		gap: 12,
		alignItems: 'center',
	},
	actionUserText: {
		display: 'flex',
		justifyContent: 'space-between',
		gap: 4,
	},
	actionUserName: {
		fontSize: 14,
		fontWeight: '500',
		color: '#FFFFFF',
	},
	actionUserTypeWrapper: {
		display: 'flex',
		flexDirection: 'row',
		gap: 6,
		alignItems: 'center',
	},
	actionUserTypeNew: {
		width: 6,
		height: 6,
		borderRadius: 6,
		backgroundColor: '#CC3F02',
	},
	actionUserType: {
		fontSize: 14,
		fontWeight: '400',
		color: '#B3B3B3',
	},
	actionInfo: {
		display: 'flex',
		gap: 4,
		alignItems: 'flex-end',
	},
	actionMoney: {
		fontSize: 14,
		fontWeight: '400',
		color: '#FFFFFF',
	},
	actionDate: {
		fontSize: 14,
		fontWeight: 400,
		color: '#B3B3B3',
	},
});

export default Home;
