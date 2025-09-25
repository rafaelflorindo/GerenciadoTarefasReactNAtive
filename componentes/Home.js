import { View, Image, Text, StyleSheet, TouchableOpacity } from "react-native";
import img1 from '../assets/favicon.png'
import { useNavigation } from "@react-navigation/native";

export default function Home() {
    
    const navigation = useNavigation();
    return (
        <View style={estilo.container}>
            <Image source={img1} />
            <Text style={estilo.titulo}>Gerenciador de Tarefas</Text>
            <View style={estilo.menu}>
                <TouchableOpacity style={estilo.botao} onPress={() => navigation.navigate("CadastrarTarefas")}>
                    <Text style={estilo.textoBotao}>Cadastrar</Text>
                    <Text style={estilo.textoDescricao}>Cadastrar tarefas</Text>
                </TouchableOpacity>
                <TouchableOpacity style={estilo.botao} onPress={() => navigation.navigate("ListarTarefas")}>
                    <Text style={estilo.textoBotao}>Listar</Text>
                    <Text style={estilo.textoDescricao}>Relação de tarefas cadastradas</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
const estilo = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f1f0f3', // fundo branco como no print
        padding: 15,
    },
    titulo: {
        color: '#333',
        fontSize: 24,
        fontWeight: '800',
        marginBottom: 20,
    },
    menu: {
        width: '100%',
        alignItems: 'center',
    },
    botao: {
        height: 80,
        width: '100%',
        borderRadius: 12,
        backgroundColor: '#fff', // botões brancos
        borderColor: '#e3e2e7',
        borderWidth: 1,
        marginTop: 15,
        padding: 15,
        flexDirection: 'column',
        alignItems: 'left',
        // sombra iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,

        // sombra Android
        elevation: 3,
    },
    textoBotao: {
        color: '#333',
        fontWeight: '600',
        fontSize: 18,
        marginLeft: 10,
    },
    textoDescricao: {
        color: '#c7c4ce',
        fontWeight: '500',
        fontSize: 18,
        marginLeft: 10, 
        marginBottom: 10,
    },
});
