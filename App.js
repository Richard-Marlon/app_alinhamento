import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import BuscaVeiculo from './src/screens/BuscaVeiculo';
import Checkout from './src/screens/Checkout';
import Laudo from './src/screens/Laudo';
import Medicao from './src/screens/Medicao';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="BuscaVeiculo">
        <Stack.Screen name="BuscaVeiculo" component={BuscaVeiculo}
          options={{ title: 'Buscar Veículo' }} />
        <Stack.Screen name="Medicao" component={Medicao}
          options={{ title: 'Medição de Ângulos' }} />
        <Stack.Screen name="Laudo" component={Laudo}
          options={{ title: 'Laudo do Serviço' }} />
        <Stack.Screen name="Checkout" component={Checkout}
          options={{ title: 'Checkout' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}