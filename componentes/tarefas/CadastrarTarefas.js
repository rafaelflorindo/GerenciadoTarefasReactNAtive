import { useState } from "react";
import { View, Image, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from "react-native";

import imgTarefa from '../../assets/tarefas.png'

export default function CadastrarTarefas() {
    const [titulo, setTitulo] = useState("")
    const [descricao, setDescricao] = useState("")
    const [responsavel, setResponsavel] = useState("")
    const [dataInicio, setDataInicio] = useState("")
    const [tarefas, setTarefas] = useState(
        [
            {
                id: 1,
                titulo: "Aula de Front",
                descricao: "Estudo de Array em UseState",
                responsavel: "Seu nome",
                inicio: "01/09/2025",
                ativo: true,
              },
              {
                id: 2,
                titulo: "Aula de Mobile",
                descricao: "Estudo de Array em UseState",
                responsavel: "Seu nome",
                inicio: "02/09/2025",
                ativo: true,
              },

        ])

    const cadastrarTarefa = () => {
        console.log("Cadastrando tarefa")

        if(!titulo || !descricao || !responsavel || !dataInicio){
            console.log("Todos os campos devem ser preenchidos!")
            Alert.alert("Erro", "Todos os campos devem ser preenchidos!")
            return
        }
        
        const novaTarefa = {
            id:tarefas.length + 1,
            titulo, 
            descricao, 
            responsavel, 
            dataInicio
        }
        setTarefas([...tarefas, novaTarefa]);

        console.log("A tarefa " + titulo + " foi cadastrado com sucesso!!!");
        Alert.alert("A tarefa " + titulo + " foi cadastrado com sucesso!!!");
        console.log(tarefas)
        setTitulo("");
        setDescricao("");
        setResponsavel("");
        setDataInicio("");
    }

    return (
        <View style={estilo.container}>

            <Image source={imgTarefa} style={estilo.imgTopo}/>
            
            <Text style={estilo.titulo}>Gerenciador de Tarefas</Text>
            <View style={estilo.formulario}>
                <TextInput
                    value={titulo}
                    onChangeText={setTitulo}
                    style={estilo.input}
                    placeholder="Informe o título da tarefa"
                />
                <TextInput
                    value={descricao}
                    onChangeText={setDescricao}
                    style={estilo.input}
                    placeholder="Descreva a tarefa"
                />
                <TextInput
                    value={responsavel}
                    onChangeText={setResponsavel}
                    style={estilo.input}
                    placeholder="Informe o nome do Responsável"
                />
                <TextInput
                    value={dataInicio}
                    onChangeText={setDataInicio}
                    style={estilo.input}
                    placeholder="Informe o título da tarefa"
                />
                <TouchableOpacity style={estilo.botao} onPress={cadastrarTarefa}>
                    <Text style={estilo.textoBotao}>Cadastrar</Text>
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
        color: '#333', fontSize: 20, fontWeight: '800', marginBottom:40
    },
    formulario: {
        width: '95%',
        height: 400,
        backgroundColor: '#fff7bd',
        borderRadius: 8,
        alignItems: 'center',
        paddingTop: 20,
    },
    input: {
        height: 50, width: '90%', borderRadius: 5, backgroundColor: '#fff',
        borderColor: '#000', borderWidth: 1, marginTop: 20,
        padding: 5
    },
    botao: {
        height: 50, width: '90%', borderRadius: 5, backgroundColor: 'green',
        borderColor: '#000', borderWidth: 1, marginTop: 20,
        padding: 5, alignItems: 'center', justifyContent: 'center'
    },
    textoBotao: {
        color: '#fff',
        fontWeight: '800',
        fontSize: 25
    },
    imgTopo:{
        width:200,
        height: 200,
        marginBottom:40
    }
})