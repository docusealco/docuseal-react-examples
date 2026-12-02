import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import type { StackScreenProps } from '@react-navigation/stack';
import type { RootStackParamList } from '../App';

// EU Cloud: add host: 'cdn.docuseal.eu' to the DocusealForm props.
// On-Premises: add host: 'your-host' to the DocusealForm props.
export default function SignForm({ navigation, route }: StackScreenProps<RootStackParamList, 'SignForm'>) {
	const { src, email } = route.params;
	const [loading, setLoading] = useState(true);

	const html = `
		<!DOCTYPE html>
		<html>
			<head>
				<meta name="viewport" content="width=device-width, initial-scale=1.0">
			</head>
			<body style="margin: 0">
				<div id="root"></div>
				<script type="importmap">
					{
						"imports": {
							"@docuseal/react": "https://unpkg.com/@docuseal/react@1.0.76/dist/index.esm.js",
							"react": "https://esm.sh/react@19.3.1",
							"react-dom/client": "https://esm.sh/react-dom@19.3.1/client"
						}
					}
				</script>
				<script type="module">
					import { createElement } from 'react'
					import { createRoot } from 'react-dom/client'
					import { DocusealForm } from '@docuseal/react'

					const post = (type) => (detail) => {
						window.ReactNativeWebView.postMessage(JSON.stringify({ type, detail }))
					}

					createRoot(document.getElementById('root')).render(
						createElement(DocusealForm, {
							src: ${JSON.stringify(src)},
							email: ${JSON.stringify(email)},
							withDecline: true,
							style: { height: '100vh' },
							onLoad: post('load'),
							onComplete: post('completed'),
							onDecline: post('declined'),
						})
					)
				</script>
			</body>
		</html>
	`;

	return (
		<View style={{ flex: 1 }}>
			<WebView
				source={{ html }}
				onMessage={(event) => {
					const { type, detail } = JSON.parse(event.nativeEvent.data);

					console.log(type, detail);

					if (type === 'load') setLoading(false);
					if (type === 'completed') navigation.popTo('Home', { status: 'Document signed' });
					if (type === 'declined') navigation.popTo('Home', { status: 'Signing declined' });
				}}
			/>
			{loading && <ActivityIndicator size="large" style={StyleSheet.absoluteFill} />}
		</View>
	);
}
