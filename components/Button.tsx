import React from 'react';
import { Image, Pressable, StyleSheet, Text } from 'react-native';

type ButtonProps = {
	children: string;
	icon: any;
};

const Button = (props: ButtonProps) => {
	return (
		<Pressable style={styles.button}>
			<Image style={styles.icon} source={props.icon} />
			<Text style={styles.text}>{props.children}</Text>
		</Pressable>
	);
};

const styles = StyleSheet.create({
	button: {
		width: 64,
		height: 64,
		display: 'flex',
		alignItems: 'center',
		gap: 6,
		paddingHorizontal: 3,
		paddingVertical: 8,
	},
	icon: {
		width: 24,
		height: 24,
	},
	text: {
		fontWeight: '500',
		fontSize: 14,
		color: '#ffffff',
	},
});

export default Button;
