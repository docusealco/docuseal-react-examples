import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
import type { RootStackParamList } from '../App';

const SRC = 'https://docuseal.com/d/LEVGR9rhZYf86M';
const EMAIL = 'signer@example.com';

export default function Home({ navigation, route }: StackScreenProps<RootStackParamList, 'Home'>) {
	const status = route.params?.status;

	return (
		<View style={styles.screen}>
			<Text style={styles.title}>Sample Document</Text>
			<Text style={styles.text}>Sign the document as {EMAIL} without leaving the app.</Text>

			{status && <Text style={styles.status}>{status}</Text>}

			<Pressable
				style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
				onPress={() => navigation.navigate('SignForm', { src: SRC, email: EMAIL })}
			>
				<Text style={styles.buttonText}>{status ? 'Sign Again' : 'Sign Document'}</Text>
			</Pressable>
		</View>
	);
}

const styles = StyleSheet.create({
	screen: { flex: 1, justifyContent: 'center', padding: 24, gap: 12, backgroundColor: '#faf7f5' },
	title: { fontSize: 28, fontWeight: '700', color: '#291334' },
	text: { fontSize: 16, lineHeight: 23, color: '#6b5f73' },
	status: {
		alignSelf: 'flex-start',
		paddingVertical: 6,
		paddingHorizontal: 12,
		borderRadius: 999,
		overflow: 'hidden',
		fontSize: 14,
		fontWeight: '600',
		color: '#291334',
		backgroundColor: '#e7e2df',
	},
	button: { marginTop: 12, paddingVertical: 15, borderRadius: 999, alignItems: 'center', backgroundColor: '#291334' },
	buttonPressed: { opacity: 0.7 },
	buttonText: { fontSize: 16, fontWeight: '600', color: '#ffffff' },
});
