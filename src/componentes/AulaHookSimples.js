import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function AulaHookSimples() {
    const [contador, setContador] = useState(0); // Criamos o estado chamado' contador' 

    function incrementar(){
        setContador(contador+1);
    }
    function decrementar(){
        if(contador > 0){
            setContador(contador-1);
        }
        
    }
    return (
        <View style={styles.container}>
            
            <Text style={styles.legenda}>Você clicou:</Text>
            <Text style={[styles.numero, contador < 0 && { color: 'red' }]}>{contador} vezes</Text>
            <TouchableOpacity style={styles.botao}
                onPress={() =>incrementar()} >
                <Text style={styles.textoBotao}>+</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.botao}
                onPress={() =>decrementar()} >
                <Text style={styles.textoBotao}>-</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setContador(0)}>
                <Text style={styles.reset}>Zerar</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    numero: { fontSize: 30, fontWeight: 'bold', marginVertical: 10, color: '#28a745' },
    legenda: { fontSize: 18, color: 'white' },
    botao: { backgroundColor: '#28a745', padding: 10, borderRadius: 5, marginBottom: 5 },
    textoBotao: { color: '#fff', fontWeight: 'bold' },
    reset: { marginTop: 20, color: 'white', backgroundColor: '#1d92ffff', padding: 15, borderRadius: 10 }
});