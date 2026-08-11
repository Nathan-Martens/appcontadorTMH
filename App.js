import { StyleSheet, Text, View } from 'react-native';
import AulaHookSimples from './src/componentes/AulaHookSimples';

export default function App() {
  return (
    <View style={styles.container}>
      <AulaHookSimples>

      </AulaHookSimples>
      <Text style={styles.programa}>Contador de Click</Text>
      <Text style={styles.credito}>Desenvolvido por : Nathan Martens - 2026</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#742828ff',
    alignItems: 'center',
    justifyContent: 'center',

  },
  programa: {
    fontWeight: 'bold',
    fontSize: 15,
    color: 'white'
  },
  credito: {
    fontWeight: '500',
    fontSize: '15',
    fontStyle: 'italic',
    color: 'white',
  }
});