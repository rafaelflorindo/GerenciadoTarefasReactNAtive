import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./componentes/Home"
import CadastrarTarefas from "./componentes/tarefas/CadastrarTarefas";
import ListarTarefas from "./componentes/tarefas/ListarTarefas";

const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="CadastrarTarefas" component={CadastrarTarefas} />
        <Stack.Screen name="ListarTarefas" component={ListarTarefas} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}