import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Home from './components/Home';
import SignForm from './components/SignForm';

export type RootStackParamList = {
	Home: { status?: string } | undefined;
	SignForm: { src: string; email: string };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
	return (
		<NavigationContainer>
			<Stack.Navigator>
				<Stack.Screen name="Home" component={Home} />
				<Stack.Screen name="SignForm" component={SignForm} options={{ title: 'Sign Document' }} />
			</Stack.Navigator>
		</NavigationContainer>
	);
}
