import { View, Image, Text, TouchableOpacity, StyleSheet } from "react-native";

import imgTarefa from '../assets/tarefas.png'
import imgSobre from '../assets/tarefa-concluida.png'

export default function Home(){
    
    return(
        <View style={estilo.container}>
            <Text style={estilo.titulo}>Lista de opções</Text>
            <View style={estilo.menu}>
                <TouchableOpacity style={estilo.botao}>
                    <Image source={imgTarefa} style={estilo.btnImg}/>
                    <Text style={estilo.textoBotao}>Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity style={estilo.botao}>
                    <Image source={imgSobre} style={estilo.btnImg}/>
                    <Text style={estilo.textoBotao}>Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity style={estilo.botao}>
                    <Image source={imgSobre} style={estilo.btnImg}/>
                    <Text style={estilo.textoBotao}>Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity style={estilo.botao}>
                    <Image source={imgSobre} style={estilo.btnImg}/>
                    <Text style={estilo.textoBotao}>Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity style={estilo.botao}>
                    <Image source={imgSobre} style={estilo.btnImg}/>
                    <Text style={estilo.textoBotao}>Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity style={estilo.botao}>
                    <Image source={imgSobre} style={estilo.btnImg}/>
                    <Text style={estilo.textoBotao}>Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity style={estilo.botao}>
                    <Image source={imgSobre} style={estilo.btnImg}/>
                    <Text style={estilo.textoBotao}>Profile</Text>
                </TouchableOpacity>

                <TouchableOpacity style={estilo.botao}>
                    <Image source={imgSobre} style={estilo.btnImg}/>
                    <Text style={estilo.textoBotao}>Profile</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const estilo = StyleSheet.create({
    container: {
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center', 
        backgroundColor: '#f0f0f0',
    },
    titulo:{
        fontWeight:'bold',
        fontSize:20,
        marginTop:10,
        textTransform:'uppercase'
    },
    menu:{
        width:'95%',
        justifyContent: 'center', 
        alignItems: 'center',
        flexDirection:'row', //alinhar elementos na mesma linha
        flexWrap:"wrap", //permite quebrar linha caso não caiba na linha
        justifyContent:"space-evenly",
  
        borderRadius:20,
    },
    botao:{
        alignItems:'center',
        justifyContent:'center',
        marginTop:30,
        padding:15,
        borderRadius:15,
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        // Android shadow properties (for API 28 and above)
        elevation: 5, // Required for shadow on Android 
    },
    textoBotao:{
        fontWeight:'bold',
        marginTop:10,
        textTransform:'uppercase'
    },
    btnImg:{
        width:100,
        height:100
    }
})