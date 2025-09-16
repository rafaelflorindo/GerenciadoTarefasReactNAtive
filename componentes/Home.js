import { useState } from "react";
import { View, Image, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from "react-native";
import img1 from '../assets/favicon.png'
import { useNavigation } from "@react-navigation/native";

export default function Home() {
    
    const navigation = useNavigation();
    return (
        <View style={estilo.container}>
            <Image source={img1} />
            <Text style={estilo.titulo}>Gerenciador de Tarefas</Text>
            <View style={estilo.formulario}>
                <TouchableOpacity style={estilo.botao} onPress={() => navigation.navigate("CadastrarTarefas")}>
                    <Text style={estilo.textoBotao}>Cadastrar</Text>
                </TouchableOpacity>
                <TouchableOpacity style={estilo.botao} onPress={() => navigation.navigate("ListarTarefas")}>
                    <Text style={estilo.textoBotao}>Listar</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
const estilo = StyleSheet.create({
    container: {
        flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#95cfb7',
    },
    titulo: {
        color: '#333', fontSize: 20, fontWeight: '800'
    },
    formulario: {
        width: '95%',
        height: 500,
        backgroundColor: '#fff7bd',
        borderRadius: 2,
        alignItems: 'center',
        paddingTop: 20,
    },
    input: {
        height: 50, width: '90%', borderRadius: 5, backgroundColor: '#fff',
        borderColor: '#000', borderWidth: 1, marginTop: 10,
        padding: 5
    },
    botao: {
        height: 50, width: '90%', borderRadius: 5, backgroundColor: 'green',
        borderColor: '#000', borderWidth: 1, marginTop: 10,
        padding: 5, alignItems: 'center', justifyContent: 'center'
    },
    textoBotao: {
        color: '#fff',
        fontWeight: '800',
        fontSize: 25
    }
})