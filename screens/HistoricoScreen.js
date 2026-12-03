import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';

export default function HistoricoScreen({ historico, onLimpar }) {
  async function handlePressItem(conteudo) {
    const ehLink =
      conteudo.startsWith('http://') || conteudo.startsWith('https://');

    if (ehLink) {
      try {
        await Linking.openURL(conteudo);
      } catch {
        Alert.alert('Erro', 'Não foi possível abrir este link.');
      }
    } else {
      Alert.alert('Conteúdo do QR Code', conteudo);
    }
  }

  return (
    <View style={styles.container}>
      {historico.length === 0 ? (
        <View style={styles.vazio}>
          <Text style={styles.textoVazio}>
            Nenhum QR Code escaneado ainda.
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={historico}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.lista}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() => handlePressItem(item.conteudo)}
              >
                <Text style={styles.conteudo}>{item.conteudo}</Text>
                <Text style={styles.horario}>Lido às {item.horario}</Text>
              </TouchableOpacity>
            )}
          />

          <TouchableOpacity style={styles.botaoLimpar} onPress={onLimpar}>
            <Text style={styles.textoBotao}>Limpar Histórico</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 16,
  },
  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoVazio: {
    color: '#94A3B8',
    fontSize: 16,
  },
  lista: {
    gap: 10,
    paddingBottom: 16,
  },
  card: {
    backgroundColor: '#1E293B',
    padding: 14,
    borderRadius: 10,
    gap: 6,
  },
  conteudo: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '600',
  },
  horario: {
    color: '#94A3B8',
    fontSize: 12,
  },
  botaoLimpar: {
    backgroundColor: '#DC2626',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});