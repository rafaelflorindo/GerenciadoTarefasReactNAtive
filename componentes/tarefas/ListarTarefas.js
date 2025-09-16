import { useState } from "react";
import { View, Image, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from "react-native";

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