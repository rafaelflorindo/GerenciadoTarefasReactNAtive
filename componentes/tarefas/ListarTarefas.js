import { useState } from "react";
import { View, Image, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";

import { useNavigation } from "@react-navigation/native";

export default function ListarTarefas() {
    const navigation = useNavigation();

    return (
        <View style={estilo.container}>
            <Text style={estilo.titulo}>Gerenciador de Tarefas</Text>
            <View style={estilo.formulario}>
                
            <Text style={estilo.titulo}>Listagem de Tarefas</Text>
            </View>
        </View>
    )
}
const estilo = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f1f0f3', 
        padding: 15,
    },
    titulo: {
        color: '#333',
        fontSize: 24,
        fontWeight: '800',
        marginBottom: 20,
    },
    formulario: {
        width: '100%',
        alignItems: 'center',
    },
    input: {
        height: 50,
        width: '90%',
        borderRadius: 5,
        backgroundColor: '#fff',
        borderColor: '#000',
        borderWidth: 1,
        marginTop: 10,
        padding: 5,
    },
    botao: {
        height: 80,
        width: '100%',
        borderRadius: 12,
        backgroundColor: '#fff',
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
