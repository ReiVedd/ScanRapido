import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';

import ScannerScreen from './screens/ScannerScreen';
import HistoricoScreen from './screens/HistoricoScreen';

export default function App() {
  const [telaAtual, setTelaAtual] = useState('Scanner');
  const [historico, setHistorico] = useState([]);

  function adicionarAoHistorico(conteudo) {
    const novoItem = {
      id: String(Date.now()),
      conteudo,
      horario: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    };

    setHistorico((listaAtual) => [novoItem, ...listaAtual]);
  }

  function limparHistorico() {
    setHistorico([]);
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E293B" />

      <View style={styles.header}>
        {telaAtual === 'Historico' ? (
          <TouchableOpacity
            style={styles.botaoVoltar}
            onPress={() => setTelaAtual('Scanner')}
          >
            <Text style={styles.textoVoltar}>← Voltar</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.espacoVazio} />
        )}

        <Text style={styles.titulo}>
          {telaAtual === 'Scanner' ? 'Leitor de QR Code' : 'Histórico'}
        </Text>

        <View style={styles.espacoVazio} />
      </View>

      {telaAtual === 'Scanner' ? (
        <ScannerScreen
          onCodigoLido={adicionarAoHistorico}
          totalLidos={historico.length}
          onAbrirHistorico={() => setTelaAtual('Historico')}
        />
      ) : (
        <HistoricoScreen
          historico={historico}
          onLimpar={limparHistorico}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E293B',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 48,
  },
  header: {
    height: 56,
    backgroundColor: '#1E293B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  titulo: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  botaoVoltar: {
    width: 72,
    justifyContent: 'center',
  },
  textoVoltar: {
    color: '#38BDF8',
    fontSize: 15,
    fontWeight: 'bold',
  },
  espacoVazio: {
    width: 72,
  },
});