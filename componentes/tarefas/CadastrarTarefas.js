import { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function CadastrarTarefas() {

    const navigation = useNavigation();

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
        navigation.navigate("Home")
    }

    return (
        <View style={estilo.container}>
            
            <View style={estilo.formulario}>
                <Text style={estilo.titulo}>Cadastrar Tarefas</Text>
                <Text style={estilo.labelInput}>Título da tarefa</Text>
                <TextInput
                    value={titulo}
                    onChangeText={setTitulo}
                    style={estilo.input}
                />
                <Text style={estilo.labelInput}>Descrição</Text>
                <TextInput
                    editable
                    value={descricao}
                    onChangeText={setDescricao}
                    style={estilo.inputLongo}

                    multiline={true}
                    numberOfLines={4}
                    maxLength={2000}
                />
                <Text style={estilo.labelInput}>Responsável</Text>
                <TextInput
                    value={responsavel}
                    onChangeText={setResponsavel}
                    style={estilo.input}
                />
                <Text style={estilo.labelInput}>Data Ínicio</Text>
                <TextInput
                    value={dataInicio}
                    onChangeText={setDataInicio}
                    style={estilo.input}
                    keyboardType="number-pad"
                    placeholder="DD/MM/AAAA"                    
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
        flex: 1,
        backgroundColor: '#f1f0f3', 
        padding: 15,
    },
    titulo: {
        color: '#333',
        fontSize: 24,
        fontWeight: '800',
        marginTop: 10,
        marginBottom: 10,
    },
    formulario: {
        width: '100%',
        alignItems: 'left',
        borderRadius:15,
        backgroundColor:'#fff',
        paddingVertical: 20,
        paddingHorizontal: 20,
    },
    input: {
        height: 50,
        width: '100%',
        borderRadius: 8,
        backgroundColor: '#f1f0f3',
        borderColor: '#d5d3da',
        borderWidth: 1,
        marginTop:5,
        padding: 15,
        fontSize:16,

        // sombra iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,

        // sombra Android
        elevation: 3,
    },
    inputLongo:{
        width: '100%',
        borderRadius: 8,
        backgroundColor: '#f1f0f3',
        borderColor: '#d5d3da',
        borderWidth: 1,
        marginTop:5,
        padding: 15,
        fontSize:16,
        textAlignVertical: 'top',
        minHeight: 100,
        // sombra iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,

        // sombra Android
        elevation: 3,
    },
    labelInput:{
        marginTop: 15,
        color: '#333',
        fontWeight: '700',
        fontSize: 16,
    },
    botao: {
        height: 55, 
        width: '100%',
        borderRadius: 8,
        backgroundColor: 'green',
        marginTop: 20,
        justifyContent: 'center',
        alignItems: 'center',
    
        // sombra iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
    
        // sombra Android
        elevation: 3,

        marginBottom:20
    },
    textoBotao: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 18,
    },
});
