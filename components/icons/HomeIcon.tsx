import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
type HomeIconProps = {
	color: string;
};
export const HomeIcon = ({ color = '#ffffff' }: HomeIconProps) => (
	<Svg width="20" height="20" viewBox="0 0 20 20" fill="none">
		<Path fillRule="evenodd" clipRule="evenodd" d="M19.25 8.25L9.625 0L0 8.25V19.1628H19.25V8.25Z" fill={color} />
	</Svg>
);
